import express from 'express'
import cors from 'cors'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import unzipper from 'unzipper'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(cors())

const uploadDir = path.join(__dirname, '..', 'public', 'uploads')
fs.mkdirSync(uploadDir, { recursive: true })

app.use('/uploads', express.static(uploadDir))
app.use('/', express.static(path.join(__dirname, '..', 'public')))

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'tmp')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
})
const upload = multer({ storage })

const cleanTmp = () => {
  const tmp = path.join(__dirname, 'tmp')
  fs.mkdirSync(tmp, { recursive: true })
  return tmp
}

const findFirstHtml = dir => {
  const stack = [dir]
  while (stack.length) {
    const current = stack.pop()
    const items = fs.readdirSync(current)
    for (const it of items) {
      const full = path.join(current, it)
      const stat = fs.statSync(full)
      if (stat.isDirectory()) stack.push(full)
      else if (/index\.html$/i.test(it)) return full
    }
  }
  stack.push(dir)
  while (stack.length) {
    const current = stack.pop()
    const items = fs.readdirSync(current)
    for (const it of items) {
      const full = path.join(current, it)
      const stat = fs.statSync(full)
      if (stat.isDirectory()) stack.push(full)
      else if (/\.html$/i.test(it)) return full
    }
  }
  return null
}

app.post('/api/upload', upload.array('files'), async (req, res) => {
  try {
    cleanTmp()
    const id = String(Date.now())
    const dest = path.join(uploadDir, id)
    fs.mkdirSync(dest, { recursive: true })

    const files = req.files || []
    const zip = files.find(f => /\.zip$/i.test(f.originalname))
    if (zip) {
      const stream = fs.createReadStream(zip.path).pipe(unzipper.Extract({ path: dest }))
      await new Promise((resolve, reject) => {
        stream.on('close', resolve)
        stream.on('error', reject)
      })
    } else {
      for (const f of files) {
        const target = path.join(dest, f.originalname)
        fs.copyFileSync(f.path, target)
      }
    }

    const indexHtml = findFirstHtml(dest)
    if (!indexHtml) {
      return res.status(400).json({ success: false, error: '未找到HTML入口文件' })
    }
    const rel = path.relative(path.join(__dirname, '..', 'public'), indexHtml).replace(/\\/g, '/')
    const previewUrl = `${req.protocol}://${req.get('host')}/${rel}`
    
    res.json({
      success: true,
      data: {
        id,
        previewUrl,
        files: files.map(f => ({
          name: f.originalname,
          type: f.mimetype === 'application/zip' ? 'other' : 'html', // Simplified
          size: f.size,
          isEntry: f.originalname === path.basename(indexHtml)
        })),
        entryFile: path.basename(indexHtml),
        uploadTime: new Date().toISOString()
      }
    })
  } catch (e) {
    console.error(e)
    res.status(500).json({ success: false, error: '上传失败: ' + e.message })
  }
})

const port = process.env.PORT || 3003
app.listen(port, () => {})


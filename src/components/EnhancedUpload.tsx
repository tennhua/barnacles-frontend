import { useState, useRef } from 'react';
import { Upload, FileText, X, Eye, Download, Trash2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import { uploadFiles, validateFiles, getFileIcon, getFileUrl, type UploadResponse } from '@/api/upload';
import { FilePreview } from './FilePreview';

interface UploadedFile {
  name: string;
  type: 'html' | 'css' | 'js' | 'image' | 'other';
  size: number;
  isEntry: boolean;
}

interface UploadResult {
  id: string;
  previewUrl: string;
  files: UploadedFile[];
  entryFile: string;
  uploadTime: string;
}

interface EnhancedUploadProps {
  onUploadSuccess?: (result: UploadResult) => void;
  onUploadError?: (error: string) => void;
  maxFiles?: number;
  accept?: string;
}

export const EnhancedUpload: React.FC<EnhancedUploadProps> = ({
  onUploadSuccess,
  onUploadError,
  maxFiles = 10,
  accept = '.html,.css,.js,.zip,.jpg,.jpeg,.png,.gif,.webp,.svg'
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files);
      handleFiles(newFiles);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      handleFiles(newFiles);
    }
  };

  const handleFiles = (newFiles: File[]) => {
    // 验证文件
    const validation = validateFiles(newFiles);
    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    // 检查文件数量限制
    if (files.length + newFiles.length > maxFiles) {
      toast.error(`最多只能上传 ${maxFiles} 个文件`);
      return;
    }

    setFiles(prev => [...prev, ...newFiles]);
    toast.success(`添加了 ${newFiles.length} 个文件`);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const clearFiles = () => {
    setFiles([]);
    setUploadResult(null);
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error('请选择要上传的文件');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      // 模拟上传进度
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const result = await uploadFiles(files);
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      if (result.success && result.data) {
        setUploadResult(result.data);
        onUploadSuccess?.(result.data);
        toast.success('上传成功！');
      } else {
        throw new Error(result.error || '上传失败');
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '上传失败';
      onUploadError?.(errorMessage);
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* 上传区域 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            上传文件
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* 拖拽上传区域 */}
          <div
            className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
              dragActive 
                ? 'border-primary bg-primary/5 scale-105' 
                : 'border-border/50 hover:border-primary/50 hover:bg-muted/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept={accept}
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-foreground mb-2 text-lg font-medium">
              拖放文件到此处，或<span className="text-primary">点击上传</span>
            </p>
            <p className="text-sm text-muted-foreground">
              支持 HTML、CSS、JS 文件或包含这些文件的 ZIP 压缩包
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              最大文件大小：50MB，最多支持 {maxFiles} 个文件
            </p>
          </div>

          {/* 上传进度 */}
          {uploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>上传中...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}

          {/* 文件列表 */}
          {files.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">
                  已选择 {files.length} 个文件
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFiles}
                  disabled={uploading}
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  清空
                </Button>
              </div>
              
              <div className="grid gap-2 max-h-60 overflow-y-auto">
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-card border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{getFileIcon(file.name)}</span>
                      <div>
                        <p className="font-medium text-sm">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(file.size)}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      disabled={uploading}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 上传按钮 */}
          {files.length > 0 && !uploadResult && (
            <Button
              onClick={handleUpload}
              disabled={uploading}
              className="w-full primary-gradient text-primary-foreground"
              size="lg"
            >
              {uploading ? (
                <span className="flex items-center justify-center">
                  <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                  上传中...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <Upload className="w-4 h-4 mr-2" />
                  开始上传
                </span>
              )}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* 上传结果 */}
      {uploadResult && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Sparkles className="w-5 h-5" />
              上传成功！
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-medium">上传信息</h4>
                <div className="text-sm space-y-1">
                  <p><span className="text-muted-foreground">ID:</span> {uploadResult.id}</p>
                  <p><span className="text-muted-foreground">入口文件:</span> {uploadResult.entryFile}</p>
                  <p><span className="text-muted-foreground">上传时间:</span> {new Date(uploadResult.uploadTime).toLocaleString()}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium">文件列表</h4>
                <div className="space-y-1">
                  {uploadResult.files.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <span>{getFileIcon(file.name)}</span>
                      <span className={file.isEntry ? 'font-medium text-primary' : ''}>
                        {file.name}
                      </span>
                      {file.isEntry && <Badge variant="secondary">入口</Badge>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={() => setIsPreviewOpen(true)}
                className="flex-1 primary-gradient text-primary-foreground"
              >
                <Eye className="w-4 h-4 mr-2" />
                增强预览
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open(uploadResult.previewUrl, '_blank')}
              >
                <FileText className="w-4 h-4 mr-2" />
                基础预览
              </Button>
              <Button
                variant="outline"
                onClick={clearFiles}
              >
                <Upload className="w-4 h-4 mr-2" />
                继续上传
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 增强预览模态框 */}
      <FilePreview
        files={uploadResult?.files.map(file => ({
          name: file.name,
          type: file.type,
          size: file.size,
          url: getFileUrl(uploadResult?.id || '', file.name),
          isEntry: file.isEntry
        })) || []}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        previewUrl={uploadResult?.previewUrl}
      />
    </div>
  );
};
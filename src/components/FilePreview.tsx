import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { X, Eye, Download, Maximize2, Minimize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { getFileContent, getFileUrl } from '@/api/upload';

interface PreviewFile {
  name: string;
  type: 'html' | 'css' | 'js' | 'image' | 'other';
  size: number;
  url: string;
  isEntry?: boolean;
  content?: string;
}

interface FilePreviewProps {
  files: PreviewFile[];
  isOpen: boolean;
  onClose: () => void;
  previewUrl?: string;
}

export const FilePreview: React.FC<FilePreviewProps> = ({
  files,
  isOpen,
  onClose,
  previewUrl
}) => {
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fileContent, setFileContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const currentFile = files[currentFileIndex];

  useEffect(() => {
    const loadFileContent = async () => {
      if (!currentFile) return;
      
      setIsLoading(true);
      try {
        // 对于代码文件，获取内容进行预览
      if (currentFile.type === 'css' || currentFile.type === 'js') {
        // 从URL中提取uploadId和fileName
        const urlParts = currentFile.url.split('/');
        const uploadId = urlParts[urlParts.length - 2];
        const fileName = urlParts[urlParts.length - 1];
        
        const result = await getFileContent(uploadId, fileName);
        if (result.success && result.content) {
          setFileContent(result.content);
        } else {
          setFileContent('无法加载文件内容');
        }
      } else {
        setFileContent('');
      }
    } catch (error) {
      console.error('加载文件内容失败:', error);
      toast.error('无法加载文件内容');
      setFileContent('加载失败');
    } finally {
      setIsLoading(false);
    }
  };

  if (currentFile && isOpen) {
    loadFileContent();
  }
}, [currentFile, isOpen]);

  const goToPrevious = () => {
    setCurrentFileIndex(prev => (prev > 0 ? prev - 1 : files.length - 1));
  };

  const goToNext = () => {
    setCurrentFileIndex(prev => (prev < files.length - 1 ? prev + 1 : 0));
  };

  const downloadFile = () => {
    if (currentFile?.url) {
      const link = document.createElement('a');
      link.href = currentFile.url;
      link.download = currentFile.name;
      link.click();
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'html': return '📄';
      case 'css': return '🎨';
      case 'js': return '⚡';
      case 'image': return '🖼️';
      default: return '📎';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all duration-300 ${
      isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
    }`}>
      <Card className={`bg-background border-2 border-primary/20 shadow-2xl transition-all duration-300 ${
        isFullscreen ? 'w-full h-full max-w-none max-h-none rounded-none' : 'max-w-4xl max-h-[90vh] w-full'
      }`}>
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b">
          <div className="flex items-center gap-3">
            <CardTitle className="text-lg flex items-center gap-2">
              {getFileIcon(currentFile?.type || 'other')}
              {currentFile?.name || '文件预览'}
              {currentFile?.isEntry && (
                <Badge variant="secondary" className="ml-2">入口文件</Badge>
              )}
            </CardTitle>
            <Badge variant="outline">{currentFile?.type?.toUpperCase()}</Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFullscreen(!isFullscreen)}
              title={isFullscreen ? '退出全屏' : '全屏'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={downloadFile}
              title="下载文件"
            >
              <Download className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              title="关闭预览"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-0 flex flex-col h-full">
          {/* 文件导航 */}
          {files.length > 1 && (
            <div className="flex items-center justify-between p-4 border-b bg-muted/20">
              <Button
                variant="ghost"
                size="sm"
                onClick={goToPrevious}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                上一个
              </Button>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{currentFileIndex + 1} / {files.length}</span>
                <span>•</span>
                <span>{formatFileSize(currentFile?.size || 0)}</span>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={goToNext}
                className="flex items-center gap-2"
              >
                下一个
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* 预览内容区域 */}
          <div className="flex-1 overflow-auto p-4">
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Progress value={50} className="w-32 mb-2" />
                  <p className="text-sm text-muted-foreground">加载中...</p>
                </div>
              </div>
            ) : currentFile?.type === 'html' ? (
              <div className="w-full h-full">
                <div className="border rounded-lg overflow-hidden">
                  <iframe
                    src={currentFile.url}
                    className="w-full h-96 border-0"
                    title={currentFile.name}
                    sandbox="allow-scripts allow-same-origin"
                  />
                </div>
                <div className="mt-4 p-3 bg-muted/20 rounded-lg">
                  <h4 className="font-medium mb-2">HTML预览</h4>
                  <p className="text-sm text-muted-foreground">
                    正在使用iframe渲染HTML内容。安全沙箱已启用。
                  </p>
                </div>
              </div>
            ) : currentFile?.type === 'image' ? (
              <div className="flex flex-col items-center justify-center">
                <img
                  src={currentFile.url}
                  alt={currentFile.name}
                  className="max-w-full max-h-96 object-contain rounded-lg shadow-lg"
                />
                <div className="mt-4 text-center">
                  <p className="text-sm text-muted-foreground">
                    图片尺寸: {formatFileSize(currentFile.size)}
                  </p>
                </div>
              </div>
            ) : currentFile?.type === 'css' || currentFile?.type === 'js' ? (
              <div className="space-y-4">
                <div className="bg-muted/20 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">代码预览</h4>
                  <pre className="text-sm bg-background p-3 rounded border overflow-auto max-h-64">
                    <code>{fileContent || '无法加载文件内容'}</code>
                  </pre>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => window.open(currentFile.url, '_blank')}>
                    <Eye className="w-4 h-4 mr-2" />
                    在新窗口打开
                  </Button>
                  <Button size="sm" variant="outline" onClick={downloadFile}>
                    <Download className="w-4 h-4 mr-2" />
                    下载文件
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                <div className="text-6xl mb-4">📎</div>
                <p className="text-lg mb-2">不支持的文件类型预览</p>
                <p className="text-sm">此文件类型无法直接预览，请下载后查看</p>
                <Button className="mt-4" onClick={downloadFile}>
                  <Download className="w-4 h-4 mr-2" />
                  下载文件
                </Button>
              </div>
            )}
          </div>

          {/* 文件列表缩略图 */}
          {files.length > 1 && (
            <div className="border-t p-3 bg-muted/10">
              <h4 className="font-medium text-sm mb-2">所有文件</h4>
              <div className="flex gap-2 overflow-x-auto">
                {files.map((file, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFileIndex(index)}
                    className={`flex flex-col items-center p-2 rounded-lg border min-w-20 transition-all ${
                      index === currentFileIndex
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <span className="text-2xl mb-1">{getFileIcon(file.type)}</span>
                    <span className="text-xs truncate max-w-full">{file.name}</span>
                    {file.isEntry && (
                      <span className="text-xs text-primary mt-1">入口</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
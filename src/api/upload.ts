import { toast } from 'sonner';

// API基础配置
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3003/api';

// 上传文件接口响应类型
export interface UploadResponse {
  success: boolean;
  data?: {
    id: string;
    previewUrl: string;
    files: Array<{
      name: string;
      type: 'html' | 'css' | 'js' | 'image' | 'other';
      size: number;
      isEntry: boolean;
    }>;
    entryFile: string;
    uploadTime: string;
  };
  error?: string;
}

// 获取上传列表接口响应类型
export interface UploadsResponse {
  success: boolean;
  data?: Array<{
    id: string;
    previewUrl: string;
    uploadTime: string;
    entryFile: string;
  }>;
  error?: string;
}

// 上传文件
export const uploadFiles = async (files: File[]): Promise<UploadResponse> => {
  try {
    const formData = new FormData();
    
    files.forEach(file => {
      formData.append('files', file);
    });

    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || '上传失败');
    }

    if (result.success) {
      toast.success('文件上传成功');
      return result;
    } else {
      throw new Error(result.error || '上传失败');
    }

  } catch (error) {
    console.error('上传文件错误:', error);
    const errorMessage = error instanceof Error ? error.message : '上传失败';
    toast.error(errorMessage);
    return {
      success: false,
      error: errorMessage
    };
  }
};

// 获取上传文件列表
export const getUploads = async (): Promise<UploadsResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/uploads`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || '获取上传列表失败');
    }

    return result;

  } catch (error) {
    console.error('获取上传列表错误:', error);
    const errorMessage = error instanceof Error ? error.message : '获取上传列表失败';
    return {
      success: false,
      error: errorMessage
    };
  }
};

// 获取上传文件详情
export const getUploadDetails = async (id: string): Promise<UploadResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/uploads/${id}`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || '获取文件详情失败');
    }

    return result;

  } catch (error) {
    console.error('获取文件详情错误:', error);
    const errorMessage = error instanceof Error ? error.message : '获取文件详情失败';
    return {
      success: false,
      error: errorMessage
    };
  }
};

// 删除上传文件
export const deleteUpload = async (id: string): Promise<{ success: boolean; error?: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/uploads/${id}`, {
      method: 'DELETE',
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || '删除失败');
    }

    if (result.success) {
      toast.success('文件删除成功');
      return result;
    } else {
      throw new Error(result.error || '删除失败');
    }

  } catch (error) {
    console.error('删除文件错误:', error);
    const errorMessage = error instanceof Error ? error.message : '删除失败';
    toast.error(errorMessage);
    return {
      success: false,
      error: errorMessage
    };
  }
};

// 预览文件
export const previewFile = (previewUrl: string) => {
  window.open(previewUrl, '_blank');
};

// 验证文件类型
export const validateFiles = (files: File[]): { isValid: boolean; error?: string } => {
  const allowedTypes = [
    'text/html',
    'text/css',
    'application/javascript',
    'application/zip',
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/svg+xml'
  ];

  const allowedExtensions = ['.html', '.htm', '.css', '.js', '.zip'];

  for (const file of files) {
    const isValidType = allowedTypes.includes(file.type) || 
                       allowedExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
    
    if (!isValidType) {
      return {
        isValid: false,
        error: `不支持的文件类型: ${file.name}`
      };
    }

    // 检查文件大小 (50MB限制)
    if (file.size > 50 * 1024 * 1024) {
      return {
        isValid: false,
        error: `文件大小超过限制: ${file.name}`
      };
    }
  }

  return { isValid: true };
};

// 获取文件类型图标
export const getFileIcon = (fileName: string) => {
  const ext = fileName.toLowerCase().split('.').pop();
  
  switch (ext) {
    case 'html':
    case 'htm':
      return '📄';
    case 'css':
      return '🎨';
    case 'js':
      return '⚡';
    case 'zip':
      return '📦';
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
    case 'webp':
    case 'svg':
      return '🖼️';
    default:
      return '📎';
  }
};

// 获取文件内容（用于代码预览）
export const getFileContent = async (uploadId: string, fileName: string): Promise<{ success: boolean; content?: string; error?: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/uploads/${uploadId}/${fileName}/content`);
    
    if (!response.ok) {
      throw new Error('获取文件内容失败');
    }
    
    const content = await response.text();
    return {
      success: true,
      content
    };
    
  } catch (error) {
    console.error('获取文件内容错误:', error);
    const errorMessage = error instanceof Error ? error.message : '获取文件内容失败';
    return {
      success: false,
      error: errorMessage
    };
  }
};

// 获取文件URL（用于预览）
export const getFileUrl = (uploadId: string, fileName: string): string => {
  return `${API_BASE_URL.replace('/api', '')}/uploads/${uploadId}/${fileName}`;
};

// 格式化文件大小
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
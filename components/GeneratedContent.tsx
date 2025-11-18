import React, { useState } from 'react';
import { BlogPost } from '../types';
import { Copy, Check, FileText, Tag, Search, Image as ImageIcon, ExternalLink, Share2 } from 'lucide-react';
import { Button } from './Button';

interface GeneratedContentProps {
  post: BlogPost;
  onReset: () => void;
}

export const GeneratedContent: React.FC<GeneratedContentProps> = ({ post, onReset }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: post.title,
      text: `${post.title}\n\n${post.seoDescription}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      alert('المشاركة غير مدعومة في هذا المتصفح');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        
        {/* Header / Toolbar */}
        <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-2 text-indigo-800 font-semibold">
            <Check className="w-5 h-5" />
            <span>تم إنشاء المحتوى بنجاح</span>
          </div>
          <div className="flex gap-2">
             <Button variant="secondary" onClick={handleShare} icon={<Share2 className="w-4 h-4" />}>
              مشاركة
            </Button>
             <a 
              href="https://www.blogger.com/go/create-post" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="primary" icon={<ExternalLink className="w-4 h-4" />}>
                فتح Blogger
              </Button>
            </a>
            <Button variant="outline" onClick={onReset}>
              مقال جديد
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Title Section */}
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                <FileText className="w-4 h-4" /> عنوان المقال (Title)
              </label>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => handleCopy(post.title, 'title')}
                className="text-indigo-600 text-xs"
              >
                {copiedField === 'title' ? 'تم النسخ!' : 'نسخ العنوان'} <Copy className="w-3 h-3 ms-1" />
              </Button>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-xl font-bold text-gray-800">
              {post.title}
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-2">
             <div className="flex justify-between items-end">
              <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                <FileText className="w-4 h-4" /> محتوى المقال (HTML)
              </label>
              <div className="flex gap-2">
                 <Button 
                  variant="ghost" 
                  onClick={() => handleCopy(post.contentHtml, 'html')}
                  className="text-indigo-600 text-xs"
                >
                  {copiedField === 'html' ? 'تم النسخ!' : 'نسخ كـ HTML'} <Copy className="w-3 h-3 ms-1" />
                </Button>
              </div>
            </div>
            
            {/* Preview Area */}
            <div className="relative border border-gray-200 rounded-lg bg-white min-h-[300px] max-h-[500px] overflow-y-auto">
              <div className="sticky top-0 bg-gray-100 text-xs text-gray-500 px-4 py-2 border-b uppercase tracking-wider font-semibold z-10">
                معاينة (Preview)
              </div>
              <div 
                className="prose prose-indigo prose-lg max-w-none p-6 prose-headings:font-bold prose-a:text-indigo-600 text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }} 
              />
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* SEO Description */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <Search className="w-4 h-4" /> وصف البحث (Meta Description)
                </label>
                <Button 
                  variant="ghost" 
                  onClick={() => handleCopy(post.seoDescription, 'desc')}
                  className="text-indigo-600 text-xs"
                >
                  {copiedField === 'desc' ? 'تم!' : 'نسخ'} <Copy className="w-3 h-3 ms-1" />
                </Button>
              </div>
              <div className="p-3 bg-gray-50 rounded border border-gray-200 text-sm text-gray-700">
                {post.seoDescription}
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <Tag className="w-4 h-4" /> التصنيفات (Tags)
                </label>
                 <Button 
                  variant="ghost" 
                  onClick={() => handleCopy(post.tags.join(', '), 'tags')}
                  className="text-indigo-600 text-xs"
                >
                  {copiedField === 'tags' ? 'تم!' : 'نسخ'} <Copy className="w-3 h-3 ms-1" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, idx) => (
                  <span key={idx} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full border border-indigo-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

             {/* Image Prompt */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <ImageIcon className="w-4 h-4" /> وصف مقترح للصورة (Image Prompt)
                </label>
                <Button 
                  variant="ghost" 
                  onClick={() => handleCopy(post.suggestedImagePrompt, 'img')}
                  className="text-indigo-600 text-xs"
                >
                  {copiedField === 'img' ? 'تم!' : 'نسخ'} <Copy className="w-3 h-3 ms-1" />
                </Button>
              </div>
              <div className="p-3 bg-yellow-50 rounded border border-yellow-200 text-sm text-yellow-800 font-mono" dir="ltr">
                {post.suggestedImagePrompt}
              </div>
              <p className="text-xs text-gray-400">استخدم هذا الوصف في أدوات مثل Midjourney أو أدوات توليد الصور الأخرى للحصول على صورة بارزة للمقال.</p>
            </div>

        </div>
      </div>
    </div>
  );
};
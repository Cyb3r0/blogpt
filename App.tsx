import React, { useState } from 'react';
import { PenTool, Sparkles, Type, AlertCircle } from 'lucide-react';
import { Tone, Length, BlogPost } from './types';
import { generateBlogPost } from './services/geminiService';
import { Button } from './components/Button';
import { GeneratedContent } from './components/GeneratedContent';

function App() {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<Tone>(Tone.Professional);
  const [length, setLength] = useState<Length>(Length.Medium);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedPost, setGeneratedPost] = useState<BlogPost | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    setGeneratedPost(null);

    try {
      const result = await generateBlogPost(topic, tone, length);
      setGeneratedPost(result);
    } catch (err) {
      setError('حدث خطأ أثناء إنشاء المحتوى. يرجى المحاولة مرة أخرى. تأكد من اتصال الإنترنت.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8 font-tajawal" dir="rtl">
      
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-md mb-4">
             <PenTool className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            كاتب بلوجر <span className="text-indigo-600">الذكي</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            قم بإنشاء مقالات احترافية لمدونتك متوافقة مع معايير SEO في ثوانٍ باستخدام الذكاء الاصطناعي.
          </p>
        </div>

        {/* Main Content */}
        {!generatedPost ? (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all hover:shadow-2xl">
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Topic Input */}
                <div className="space-y-2">
                  <label htmlFor="topic" className="block text-base font-bold text-gray-700">
                    عن ماذا تريد أن تكتب اليوم؟
                  </label>
                  <div className="relative">
                    <input
                      id="topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="مثال: فوائد شرب الشاي الأخضر، كيفية الربح من الإنترنت..."
                      className="block w-full px-4 py-4 text-lg rounded-lg border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm"
                      required
                    />
                    <Sparkles className="absolute left-4 top-4 w-6 h-6 text-indigo-400" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Tone Selection */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> أسلوب الكتابة
                    </label>
                    <div className="relative">
                      <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value as Tone)}
                        className="block w-full ps-3 pe-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white shadow-sm appearance-none cursor-pointer"
                      >
                        {Object.values(Tone).map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                       <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center px-2 text-gray-700">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>

                  {/* Length Selection */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Type className="w-4 h-4" /> طول المقال
                    </label>
                    <div className="relative">
                      <select
                        value={length}
                        onChange={(e) => setLength(e.target.value as Length)}
                        className="block w-full ps-3 pe-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white shadow-sm appearance-none cursor-pointer"
                      >
                        {Object.values(Length).map((l) => (
                          <option key={l} value={l}>{l}</option>
                        ))}
                      </select>
                       <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center px-2 text-gray-700">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-4 rounded-md bg-red-50 border border-red-200">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
                      </div>
                      <div className="ms-3">
                        <h3 className="text-sm font-medium text-red-800">خطأ</h3>
                        <div className="mt-2 text-sm text-red-700">
                          <p>{error}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full py-4 text-lg font-bold shadow-indigo-200 shadow-lg hover:shadow-indigo-300 hover:-translate-y-0.5"
                  isLoading={loading}
                  icon={<Sparkles className="w-5 h-5" />}
                >
                  {loading ? 'جاري الكتابة...' : 'إنشاء المقال الآن'}
                </Button>

              </form>
            </div>
            <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 text-center text-sm text-gray-500">
              يستخدم الذكاء الاصطناعي Gemini 2.5 Flash لإنشاء محتوى عالي الجودة وسريع.
            </div>
          </div>
        ) : (
          <GeneratedContent post={generatedPost} onReset={() => setGeneratedPost(null)} />
        )}

      </div>
    </div>
  );
}

export default App;
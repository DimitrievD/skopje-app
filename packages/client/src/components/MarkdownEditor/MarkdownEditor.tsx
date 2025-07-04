import React, { useState } from 'react';
import MDEditor from '@uiw/react-md-editor';
import '@uiw/react-md-editor/markdown-editor.css';
//import '@uiw/react-markdown-preview/markdown.css';
import './MarkdownEditor.css';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  height?: number;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  placeholder = "Write your content here...",
  height = 400
}) => {
  const [preview, setPreview] = useState<'edit' | 'preview' | 'live'>('live');

  const handleChange = (val?: string) => {
    onChange(val || '');
  };

  return (
    <div className="markdown-editor-container">
      <div className="markdown-editor-toolbar">
        <div className="flex items-center gap-2 mb-2">
          <button
            type="button"
            onClick={() => setPreview('edit')}
            className={`px-3 py-1 text-sm rounded ${
              preview === 'edit' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            ✏️ Edit
          </button>
          <button
            type="button"
            onClick={() => setPreview('live')}
            className={`px-3 py-1 text-sm rounded ${
              preview === 'live' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            📝 Live Preview
          </button>
          <button
            type="button"
            onClick={() => setPreview('preview')}
            className={`px-3 py-1 text-sm rounded ${
              preview === 'preview' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            👁️ Preview Only
          </button>
        </div>
        <div className="text-xs text-gray-500 mb-2">
          Supports Markdown formatting: **bold**, *italic*, [links](url), ## headings, lists, code blocks, and more
        </div>
      </div>
      
      <MDEditor
        value={value}
        onChange={handleChange}
        preview={preview}
        height={height}
        data-color-mode="light"
        visibleDragbar={false}
        textareaProps={{
          placeholder: placeholder,
          style: {
            fontSize: 14,
            lineHeight: 1.6,
            fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
          }
        }}
        // REMOVED the invalid toolbarHeight prop from here
        previewOptions={{
          rehypePlugins: [],
          remarkPlugins: []
        }}
      />
      
      <div className="markdown-help mt-2">
        <details className="text-xs text-gray-600">
          <summary className="cursor-pointer hover:text-gray-800">Markdown Help</summary>
          <div className="mt-2 p-3 bg-gray-50 rounded text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Text Formatting:</h4>
                <ul className="space-y-1">
                  <li><code>**bold text**</code></li>
                  <li><code>*italic text*</code></li>
                  <li><code>`code`</code></li>
                  <li><code>~~strikethrough~~</code></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Structure:</h4>
                <ul className="space-y-1">
                  <li><code># Heading 1</code></li>
                  <li><code>## Heading 2</code></li>
                  <li><code>- List item</code></li>
                  <li><code>1. Numbered list</code></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Links & Images:</h4>
                <ul className="space-y-1">
                  <li><code>[Link text](URL)</code></li>
                  <li><code>![Alt text](image-url)</code></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Code Blocks:</h4>
                <ul className="space-y-1">
                  <li><code>```language</code></li>
                  <li><code>code here</code></li>
                  <li><code>```</code></li>
                </ul>
              </div>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
};

export default MarkdownEditor;
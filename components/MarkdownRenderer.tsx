import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const renderContent = () => {
    return content.split('\n').map((line, index) => {
      // YouTube Video Embed
      const youtubeMatch = line.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      if (youtubeMatch && youtubeMatch[1]) {
        const videoId = youtubeMatch[1];
        return (
          <div key={index} className="aspect-video my-4">
            <iframe
              className="w-full h-full rounded-lg shadow-lg"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        );
      }
      
      // Image Embed
      const imageUrlMatch = line.match(/^(https?:\/\/[^\s]+?\.(?:jpeg|jpg|gif|png|svg|webp))$/i);
      if (imageUrlMatch) {
        return <img key={index} src={line} alt={`Visual aid for study notes ${index}`} className="my-4 max-w-full mx-auto rounded-lg shadow-lg" />;
      }
      
      // Generic Link
      const linkMatch = line.match(/^(https?:\/\/[^\s]+)$/i);
      if (linkMatch) {
        return <p key={index}><a href={line} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-500 hover:underline break-all">{line}</a></p>;
      }

      // Heading 2
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-xl font-bold mt-4 mb-2 border-b border-gray-200 dark:border-gray-700 pb-1">{line.substring(3)}</h2>;
      }
      // Heading 3
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-lg font-semibold mt-3 mb-1">{line.substring(4)}</h3>;
      }
      // Bullet points
      if (line.startsWith('* ')) {
        const lineContent = line.substring(2);
        // Bold text within bullet points
        const parts = lineContent.split(/(\*\*.*?\*\*)/g);
        return (
          <li key={index} className="ml-5 list-disc">
            {parts.map((part, i) =>
              part.startsWith('**') && part.endsWith('**') ?
              <strong key={i} className="font-bold text-gray-800 dark:text-gray-100">{part.slice(2, -2)}</strong> :
              part
            )}
          </li>
        );
      }
      // Empty line for paragraph breaks
      if (line.trim() === '') {
        return <br key={index} />;
      }
      // Regular paragraph with bold text handling
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={index} className="my-1">
          {parts.map((part, i) =>
            part.startsWith('**') && part.endsWith('**') ?
            <strong key={i} className="font-bold text-gray-800 dark:text-gray-100">{part.slice(2, -2)}</strong> :
            part
          )}
        </p>
      );
    });
  };

  return <div className="space-y-2">{renderContent()}</div>;
};

export default MarkdownRenderer;
// GitHub Pages with JavaScript serverless function
export default async function handler(request) {
    const url = new URL(request.url);
    const channel = url.searchParams.get('channel') || '1';
    const user = url.searchParams.get('user') || 'anonymous';
    
    // Simple channel mapping
    const channels = {
        '1': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        '2': 'https://www.youtube.com/embed/9bZkp7q19f0',
        '3': 'https://www.youtube.com/embed/21X5lGlDOfg'
    };
    
    const videoUrl = channels[channel] || channels['1'];
    
    const html = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { margin: 0; padding: 0; background: black; }
        iframe { width: 100vw; height: 100vh; border: none; }
    </style>
</head>
<body>
    <iframe src="${videoUrl}?autoplay=1&controls=0" 
            allow="autoplay; fullscreen" 
            allowfullscreen></iframe>
</body>
</html>`;
    
    return new Response(html, {
        headers: {
            'Content-Type': 'text/html',
            'Access-Control-Allow-Origin': '*'
        }
    });
}

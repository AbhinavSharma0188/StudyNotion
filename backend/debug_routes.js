const express = require('express');
const app = express();
const courseRoutes = require('./routes/course');

app.use('/api/v1/course', courseRoutes);

function printRoutes(stack, basePath) {
    stack.forEach(function(layer) {
        if (layer.route) {
            const methods = Object.keys(layer.route.methods).join(', ').toUpperCase();
            console.log(`${methods} ${basePath}${layer.route.path}`);
        } else if (layer.name === 'router' && layer.handle.stack) {
            let nextPath = basePath;
            // This is a bit of a hack to get the router path, express structure is complex
            if (layer.regexp) {
                const match = layer.regexp.toString().match(/^\/\^\\(?:\/)?([a-zA-Z0-9_\-\.]+)/);
                if (match) {
                    // This matching logic is very specific and might fail for complex regex
                    // It's better to trust the manual mapping if possible
                }
            }
           printRoutes(layer.handle.stack, basePath);
        }
    });
}
console.log("--- Registered Routes in ./routes/course ---");
// We can't easily inspect the 'app' routes without fully initializing server stuff usually,
// but we can inspect the router directly.
courseRoutes.stack.forEach(layer => {
    if (layer.route) {
        const methods = Object.keys(layer.route.methods).join(', ').toUpperCase();
        console.log(`${methods} /api/v1/course${layer.route.path}`);
    }
});

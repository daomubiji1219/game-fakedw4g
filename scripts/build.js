'use strict';

var fs = require('fs');
var path = require('path');
var page = require('../src/index.js');

var root = path.resolve(__dirname, '..');
var outputPath = path.join(root, 'index.html');

fs.writeFileSync(outputPath, page.renderHtml(0), 'utf8');
console.log('Generated ' + outputPath);

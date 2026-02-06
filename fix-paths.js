const fs = require("fs");
const path = require("path");

function fixPathsInFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, "utf8");

    // Fix _next paths - remove extra dots and slashes
    content = content.replace(/\.\/_next\.\//g, "./_next/");
    content = content.replace(/\.\.\/_next\.\//g, "./_next/");
    content = content.replace(/\/_next\//g, "./_next/");

    // Fix CSS and JS asset paths
    content = content.replace(
      /href="\.\/_next\.\/static\//g,
      'href="./_next/static/'
    );
    content = content.replace(
      /src="\.\/_next\.\/static\//g,
      'src="./_next/static/'
    );
    content = content.replace(
      /href="\.\.\/_next\.\/static\//g,
      'href="./_next/static/'
    );
    content = content.replace(
      /src="\.\.\/_next\.\/static\//g,
      'src="./_next/static/'
    );

    // Fix image paths in public folder
    content = content.replace(
      /src="\/([^"]*\.(png|jpg|jpeg|gif|svg|webp))"/g,
      'src="./$1"'
    );
    content = content.replace(
      /href="\/([^"]*\.(png|jpg|jpeg|gif|svg|webp))"/g,
      'href="./$1"'
    );

    // Fix navigation links (but keep external links as absolute)
    content = content.replace(
      /href="\/([^"]*)"(?![^>]*target="_blank")/g,
      'href="./$1"'
    );

    // Fix any remaining absolute paths in JavaScript
    content = content.replace(/\/static\//g, "./static/");

    // Fix specific image paths in JavaScript
    content = content.replace(/\/keys-01\.png/g, "./keys-01.png");
    content = content.replace(
      /\/mobile-price-advisor-07\.jpg/g,
      "./mobile-price-advisor-07.jpg"
    );
    content = content.replace(/\/fb\.svg/g, "./fb.svg");
    content = content.replace(/\/twitter\.svg/g, "./twitter.svg");
    content = content.replace(/\/youtube\.svg/g, "./youtube.svg");

    fs.writeFileSync(filePath, content, "utf8");
    console.log(`Fixed paths in: ${filePath}`);
  } catch (error) {
    console.error(`Error fixing paths in ${filePath}:`, error.message);
  }
}

function fixPathsInDirectory(dirPath) {
  try {
    const files = fs.readdirSync(dirPath);

    for (const file of files) {
      const filePath = path.join(dirPath, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        fixPathsInDirectory(filePath);
      } else if (file.endsWith(".html")) {
        fixPathsInFile(filePath);
      }
    }
  } catch (error) {
    console.error(`Error processing directory ${dirPath}:`, error.message);
  }
}

// Fix paths in dist directory - ORIGINAL Karina Code
// const distPath = path.join(__dirname, 'dist');
// if (fs.existsSync(distPath)) {
//   console.log('Fixing paths in dist directory...');
//   fixPathsInDirectory(distPath);
//   console.log('Path fixing completed!');
// } else {
//   console.error('Dist directory not found!');
// }

// Fix paths in out directory - PAT TEST
const outPath = path.join(__dirname, "out");
if (fs.existsSync(outPath)) {
  console.log("Fixing paths in out directory...");
  fixPathsInDirectory(outPath);
  console.log("Path fixing completed!");
} else {
  console.error("out directory not found!");
}

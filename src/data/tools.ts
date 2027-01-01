import { FileText, Image, Code2, QrCode, CaseSensitive, LockKeyhole, FilePlus2, Scissors, FileImage, Maximize, Crop, FileType, Braces, Binary, Link2, Code, Search, Bot, CalendarDays, Calculator, Clock3, Percent, Mail, Mailbox, type LucideIcon } from "lucide-react";
export type ToolItem={slug:string;name:string;description:string;category:string;icon:LucideIcon;tag:string;mode:string};
export const tools:ToolItem[]=[
{slug:"word-counter",name:"Word Counter",description:"Count words, characters, sentences and estimate reading time.",category:"Writing",icon:FileText,tag:"Popular",mode:"text"},
{slug:"case-converter",name:"Case Converter",description:"Convert text to uppercase, lowercase, title or sentence case.",category:"Writing",icon:CaseSensitive,tag:"Free",mode:"case"},
{slug:"text-cleaner",name:"Text Cleaner",description:"Remove extra spaces, blank lines and duplicate lines.",category:"Writing",icon:FileText,tag:"Free",mode:"clean"},
{slug:"email-template-writer",name:"Email Template Writer",description:"Create polished emails from built-in templates, with no AI or account needed.",category:"Writing",icon:Mail,tag:"Free",mode:"email"},
{slug:"temporary-email",name:"Temporary Email",description:"Create a disposable inbox and receive verification emails without using your personal address.",category:"Email",icon:Mailbox,tag:"Popular",mode:"tempmail"},
{slug:"pdf-merge",name:"PDF Merger",description:"Combine multiple PDF files into one PDF in your browser.",category:"PDF",icon:FilePlus2,tag:"Popular",mode:"pdfmerge"},
{slug:"pdf-split",name:"PDF Splitter",description:"Extract a page range from a PDF into a new file.",category:"PDF",icon:Scissors,tag:"Free",mode:"pdfsplit"},
{slug:"image-compressor",name:"Image Compressor",description:"Compress an image in your browser and download a smaller copy.",category:"Image",icon:Image,tag:"Popular",mode:"compress"},
{slug:"image-resizer",name:"Image Resizer",description:"Resize an image to custom dimensions and download it.",category:"Image",icon:Maximize,tag:"Free",mode:"resize"},
{slug:"image-cropper",name:"Image Cropper",description:"Crop an image to a selected aspect ratio.",category:"Image",icon:Crop,tag:"Free",mode:"crop"},
{slug:"jpg-to-webp",name:"JPG to WebP",description:"Convert JPEG or PNG images to modern WebP format.",category:"Image",icon:FileType,tag:"Free",mode:"webp"},
{slug:"json-formatter",name:"JSON Formatter",description:"Validate, format and minify JSON data instantly.",category:"Developer",icon:Braces,tag:"Popular",mode:"json"},
{slug:"base64-converter",name:"Base64 Converter",description:"Encode text to Base64 or decode Base64 to text.",category:"Developer",icon:Binary,tag:"Free",mode:"base64"},
{slug:"url-encoder",name:"URL Encoder",description:"Encode or decode URL components safely.",category:"Developer",icon:Link2,tag:"Free",mode:"url"},
{slug:"html-formatter",name:"HTML Formatter",description:"Indent HTML markup for easier reading.",category:"Developer",icon:Code,tag:"Free",mode:"html"},
{slug:"meta-tag-generator",name:"Meta Tag Generator",description:"Generate title, description and social sharing meta tags.",category:"SEO",icon:Search,tag:"SEO",mode:"meta"},
{slug:"robots-generator",name:"Robots.txt Generator",description:"Create a basic robots.txt file for your website.",category:"SEO",icon:Bot,tag:"SEO",mode:"robots"},
{slug:"qr-code-generator",name:"QR Code Generator",description:"Create and download a QR code from text or a website URL.",category:"Productivity",icon:QrCode,tag:"Popular",mode:"qr"},
{slug:"age-calculator",name:"Age Calculator",description:"Calculate age from a date of birth.",category:"Calculators",icon:CalendarDays,tag:"Free",mode:"age"},
{slug:"percentage-calculator",name:"Percentage Calculator",description:"Calculate a percentage of a number.",category:"Calculators",icon:Percent,tag:"Free",mode:"percent"},
{slug:"date-calculator",name:"Date Difference Calculator",description:"Calculate the number of days between two dates.",category:"Calculators",icon:Clock3,tag:"Free",mode:"datediff"},
{slug:"password-generator",name:"Password Generator",description:"Generate a random password locally in your browser.",category:"Security",icon:LockKeyhole,tag:"Free",mode:"password"}
];
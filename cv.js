const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");

dropZone.addEventListener("click", () => fileInput.click());

dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.style.background = "#eee";
});

dropZone.addEventListener("dragleave", () => {
    dropZone.style.background = "white";
});

dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    fileInput.files = e.dataTransfer.files;
});

function extractData() {
    const file = fileInput.files[0];
    if (!file) {
        alert("Upload a file first!");
        return;
    }

    if (file.type === "application/pdf") {
        readPDF(file);
    } else {
        readText(file);
    }
}

// قراءة PDF
async function readPDF(file) {
    const reader = new FileReader();
    
    reader.onload = async function() {
        const typedarray = new Uint8Array(this.result);
        const pdf = await pdfjsLib.getDocument(typedarray).promise;
        let fullText = "";

        // بنمشي على الصفحات صفحة صفحة بالترتيب
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            
            // تجميع النص من كل العناصر في الصفحة
            const pageText = content.items.map(item => item.str).join(" ");
            fullText += pageText + "\n";
        }

        // دلوقتي نقدر نبعت النص كامل للدالة اللي بتحلله
        parseData(fullText);
    };

    reader.readAsArrayBuffer(file);
}

// قراءة TXT
function readText(file) {
   // const reader = new FileReader();
   // reader.onload = e => parseData(e.target.result);
   // reader.readAsText(file);
   
    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        // هنا يجب أن تضع كود البحث عن الاسم والإيميل داخل النص
        document.getElementById('name').innerText = "الاسم المستخرج"; 
    };
    reader.readAsText(file);


}
//

// استخراج البيانات
function parseData(text) {
    const name = text.match(/Name[:\-]?\s*(\w+\s\w+)/i);
    const email = text.match(/[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/);
    const phone = text.match(/\+?\d{10,15}/);
    const skills = text.match(/(Python|Java|C\+\+|HTML|CSS|JavaScript)/gi);
    const education = text.match(/(Bachelor|Master|University|College)/gi);

    document.getElementById("name").textContent = name ? name[1] : "Not found";
    document.getElementById("email").textContent = email ? email[0] : "Not found";
    document.getElementById("phone").textContent = phone ? phone[0] : "Not found";
    document.getElementById("skills").textContent = skills ? [...new Set(skills)].join(", ") : "Not found";
    document.getElementById("education").textContent = education ? education.join(", ") : "Not found";
}
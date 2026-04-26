document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // 1. أنيميشن دخول الأقسام (4K reveal)
    // ===============================
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(sec => {
        sec.style.opacity = "0";
        sec.style.transform = "translateY(30px)";
        sec.style.transition = "0.8s ease";
        observer.observe(sec);
    });


    // ===============================
    // 2. Hover Glow Effect للعناصر
    // ===============================
    document.querySelectorAll("li").forEach(li => {
        li.addEventListener("mouseenter", () => {
            li.style.textShadow = "0 0 10px rgba(56,189,248,0.7)";
        });

        li.addEventListener("mouseleave", () => {
            li.style.textShadow = "none";
        });
    });


    // ===============================
    // 3. Smooth Scroll احترافي
    // ===============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href"))
                .scrollIntoView({
                    behavior: "smooth"
                });
        });
    });


    // ===============================
    // 4. PDF تحميل مع Loading 4K
    // ===============================
    window.downloadPDF = function () {
        const cv = document.getElementById("cv");
        const buttons = document.querySelector(".buttons");

        showToast("⏳ جاري تجهيز ملف PDF...");

        buttons.style.display = "none";

        const opt = {
            margin: 0.3,
            filename: "CV-Abir-Gomaa-4K.pdf",
            image: { type: "jpeg", quality: 1 },
            html2canvas: {
                scale: 3,
                useCORS: true
            },
            jsPDF: {
                unit: "in",
                format: "a4",
                orientation: "portrait"
            }
        };

        html2pdf().set(opt).from(cv).save().then(() => {
            buttons.style.display = "block";
            showToast("✅ تم تحميل الـ PDF بنجاح");
        });
    };


    // ===============================
    // 5. Toast Notifications
    // ===============================
    function showToast(msg) {
        const toast = document.createElement("div");
        toast.innerText = msg;

        toast.style.position = "fixed";
        toast.style.bottom = "20px";
        toast.style.right = "20px";
        toast.style.background = "#0ea5e9";
        toast.style.color = "#fff";
        toast.style.padding = "12px 20px";
        toast.style.borderRadius = "10px";
        toast.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
        toast.style.zIndex = "9999";
        toast.style.fontSize = "14px";

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transition = "0.5s";
        }, 2500);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }


    // ===============================
    // 6. Cursor Glow (4K effect)
    // ===============================
    const cursor = document.createElement("div");

    cursor.style.position = "fixed";
    cursor.style.width = "15px";
    cursor.style.height = "15px";
    cursor.style.borderRadius = "50%";
    cursor.style.background = "rgba(56,189,248,0.6)";
    cursor.style.pointerEvents = "none";
    cursor.style.zIndex = "9999";
    cursor.style.transform = "translate(-50%, -50%)";
    cursor.style.filter = "blur(2px)";

    document.body.appendChild(cursor);

    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });


    // ===============================
    // 7. دخول الصفحة Animation
    // ===============================
    const cv = document.querySelector(".cv");

    cv.style.opacity = "0";
    cv.style.transform = "scale(0.95)";

    setTimeout(() => {
        cv.style.transition = "1s ease";
        cv.style.opacity = "1";
        cv.style.transform = "scale(1)";
    }, 200);

});
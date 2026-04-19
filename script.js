// Initialize Lucide Icons
lucide.createIcons();

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Download Poster as Image
async function downloadPoster() {
    const poster = document.getElementById('poster-capture');
    const loading = document.getElementById('loading');
    
    loading.style.display = 'flex';
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
        const canvas = await html2canvas(poster, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#0f172a',
            logging: false,
            onclone: (clonedDoc) => {
                const target = clonedDoc.getElementById('poster-capture');
                target.parentNode.style.left = '0';
                target.parentNode.style.position = 'relative';
                target.parentNode.style.display = 'block';
                
                // Re-initialize icons in the cloned document
                if (clonedDoc.defaultView && clonedDoc.defaultView.lucide) {
                    clonedDoc.defaultView.lucide.createIcons();
                }
            }
        });

        try {
            // Try to download directly
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = `VibeCoding_Poster_${Date.now()}.png`;
            link.href = dataUrl;
            link.click();
        } catch (e) {
            // Fallback: If direct download fails (common in file://), show the image in a new window/tab
            console.warn('Direct download failed, opening in new tab', e);
            const dataUrl = canvas.toDataURL('image/png'); // If this also fails, we use the canvas approach
            const newWindow = window.open();
            newWindow.document.write('<img src="' + dataUrl + '" style="max-width:100%; height:auto;" />');
            newWindow.document.write('<p style="font-family:sans-serif; text-align:center;">이미지를 우클릭하여 "다른 이름으로 저장"을 선택하세요.</p>');
        }
    } catch (err) {
        console.error('Final capture error:', err);
        alert('포스터를 생성할 수 없습니다. 대신 화면을 캡처하시거나, Live Server 등 웹 서버 환경에서 시도해 주세요.');
    } finally {
        loading.style.display = 'none';
    }
}

// Reveal animations on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section > div').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
    observer.observe(el);
});

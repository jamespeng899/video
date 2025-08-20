document.addEventListener('DOMContentLoaded', () => {

    // --- 导航栏滚动效果 ---
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 视频模态框逻辑 ---
    const modal = document.getElementById('videoModal');
    const modalVideoPlayer = document.getElementById('modalVideoPlayer');
    const closeButton = document.querySelector('.close-button');

    // 获取所有可点击播放的元素 (英雄区的播放按钮和所有视频卡片)
    const playableElements = document.querySelectorAll('.video-card, .btn-play');

    // 为每个可播放元素添加点击事件监听器
    playableElements.forEach(element => {
        element.addEventListener('click', () => {
            const videoSrc = element.getAttribute('data-video-src');
            if (videoSrc) {
                modalVideoPlayer.src = videoSrc;
                modal.style.display = 'block';
                // 自动播放已在video标签中设置，这里可以强制再播放一次
                modalVideoPlayer.play();
            }
        });
    });

    // 关闭模态框的函数
    const closeModal = () => {
        modal.style.display = 'none';
        // 暂停视频并清空src，防止在后台继续播放
        modalVideoPlayer.pause();
        modalVideoPlayer.src = '';
    };

    // 点击关闭按钮时关闭模态框
    closeButton.addEventListener('click', closeModal);

    // 点击模态框外部区域时关闭模态框
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // 按下 'Escape' 键时关闭模态框
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
});

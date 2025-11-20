// Devotional Page JavaScript

// Update current date
document.addEventListener('DOMContentLoaded', function () {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = new Date().toLocaleDateString('en-US', options);
    const dateEls = document.querySelectorAll('#currentDate');
    dateEls.forEach(el => el.textContent = dateStr);
});

// Play Audio Button
document.getElementById('playAudio')?.addEventListener('click', function () {
    const audioPlayer = document.getElementById('audioPlayer');
    audioPlayer.classList.remove('d-none');
    audioPlayer.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Simulate audio playback
    const playBtn = document.getElementById('audioPlayBtn');
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';

    // Simulate progress
    const progressBar = audioPlayer.querySelector('.progress-bar');
    let progress = 0;
    const interval = setInterval(() => {
        progress += 0.5;
        progressBar.style.width = progress + '%';

        if (progress >= 100) {
            clearInterval(interval);
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }, 100);
});

// Audio Play/Pause Toggle
document.getElementById('audioPlayBtn')?.addEventListener('click', function () {
    const icon = this.querySelector('i');
    if (icon.classList.contains('fa-play')) {
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
    } else {
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
    }
});

// Share Button
document.getElementById('shareBtn')?.addEventListener('click', function () {
    if (navigator.share) {
        navigator.share({
            title: 'Finding Peace in God\'s Presence',
            text: 'Check out today\'s devotional on SpiritualPath',
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback for browsers that don't support Web Share API
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent('Check out today\'s devotional: ' + window.location.href)}`;
        window.open(whatsappUrl, '_blank');
    }
});

// Share Prayer
function sharePrayer() {
    const prayerText = "Heavenly Father, teach me to be still in Your presence. In the midst of my busy day, help me to pause and remember that You are God. Give me the wisdom to trust Your sovereignty and the peace that comes from knowing You are in control.";
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent('🙏 Prayer for Today:\n\n' + prayerText)}`;
    window.open(whatsappUrl, '_blank');
}

// Join Discussion
function joinDiscussion() {
    const whatsapp = '+2348012345678';
    const message = 'Hi! I just read today\'s devotional "Finding Peace in God\'s Presence" and would love to join the discussion.';
    window.open(`https://wa.me/${whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank');
}

// Save devotional to reading history
function saveToHistory() {
    const devotional = {
        date: new Date().toISOString(),
        title: 'Finding Peace in God\'s Presence',
        verse: 'Psalm 46:10',
        read: true
    };

    let history = JSON.parse(localStorage.getItem('devotionalHistory') || '[]');
    history.unshift(devotional);

    // Keep only last 30 days
    if (history.length > 30) {
        history = history.slice(0, 30);
    }

    localStorage.setItem('devotionalHistory', JSON.stringify(history));
}

// Mark as read after 30 seconds
setTimeout(saveToHistory, 30000);

// User avatar click
document.getElementById('userAvatar')?.addEventListener('click', function () {
    if (confirm('Do you want to sign out?')) {
        localStorage.removeItem('spiritualPathUser');
        window.location.href = 'login.html';
    }
});

// Fungsi 1: Sembunyi/Tampil Penjelasan
function toggleExplanation(id) {
    const paragraph = document.getElementById('paragraf-' + id);
    
    if (paragraph.style.display !== 'none') {
        const hideConfirm = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");
        if (hideConfirm) {
            paragraph.style.display = 'none';
        }
    } else {
        const showConfirm = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
        if (showConfirm) {
            paragraph.style.display = 'block';
        }
    }
}

// Fungsi 2: Ubah Mode Tampilan (RAPI vs BERANTAKAN)
function ubahMode() {
    const body = document.getElementById('page-body');
    const button = document.getElementById('mode-toggle');

    if (body.classList.contains('rapi-mode')) {
        body.classList.remove('rapi-mode');
        body.classList.add('berantakan-mode');
        button.textContent = "Mode Rapi";
    } else {
        body.classList.remove('berantakan-mode');
        body.classList.add('rapi-mode');
        button.textContent = "Mode Berantakan";
    }
}
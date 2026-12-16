/*!
* Start Bootstrap - Creative v7.0.7 (https://startbootstrap.com/theme/creative)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-creative/blob/master/LICENSE)
*/
//
// Scripts
// 

// ====== [DITAMBAHKAN] GANTI dengan URL Web App hasil Deploy Apps Script (berakhiran /exec) ======
const scriptURL = 'https://script.google.com/macros/s/AKfycbwMOhIHP7s7Uqz_hcEFqy8z0Nypg_9y2i3qxxkJ0Amtj8COv-rcm3KRUVKUpdrpK0fVuw/exec';

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    // [DIUBAH] tombol dropdown "Layanan" dikecualikan agar menu tidak tertutup sebelum submenu terbuka,
    // dan item dropdown ditambahkan agar menu tertutup setelah submenu dipilih
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link:not(.dropdown-toggle), #navbarResponsive .dropdown-item')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Activate SimpleLightbox plugin for portfolio items
    new SimpleLightbox({
        elements: '#portfolio a.portfolio-box'
    });

    // ====== [DITAMBAHKAN] Tanggal pengambilan tidak boleh sebelum hari ini ======
    const tanggal = document.getElementById('kc-tanggal');
    if (tanggal) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        tanggal.min = `${yyyy}-${mm}-${dd}`;
    }

    // ====== [DITAMBAHKAN] Kirim formulir Kue Custom dan Pemesanan Online ke Google Sheets ======
    document.querySelectorAll('.form-sheet').forEach(form => {
        form.addEventListener('submit', e => {
            e.preventDefault();

            const button = form.querySelector('button[type="submit"]');
            const status = form.querySelector('.form-status');

            button.disabled = true;
            button.textContent = 'Mengirim...';
            status.className = 'form-status';
            status.textContent = '';

            fetch(scriptURL, { method: 'POST', body: new FormData(form) })
                .then(() => {
                    status.className = 'form-status alert alert-success';
                    status.textContent = 'Terima kasih! Pesanan Anda berhasil dikirim. Kami akan menghubungi lewat WhatsApp.';
                    form.reset();
                })
                .catch(error => {
                    console.error('Error!', error.message);
                    status.className = 'form-status alert alert-danger';
                    status.textContent = 'Pesanan gagal dikirim. Periksa koneksi internet lalu coba lagi.';
                })
                .finally(() => {
                    button.disabled = false;
                    button.textContent = button.dataset.label;
                });
        });
    });

});

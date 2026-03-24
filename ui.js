const ui = {
    show: function(id) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(id).classList.add('active');
    }
};
setTimeout(() => ui.show('auth-screen'), 2000);

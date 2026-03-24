const auth = {
    user: null,
    login: function() {
        const nick = document.getElementById('nick').value;
        const pass = document.getElementById('pass').value; // Просто для вида

        if(!nick) return alert("Введи ник!");

        this.user = {
            nick: nick,
            role: (nick === 'Safitov' ? 'creator' : 'user')
        };

        ui.show('main-screen');
        this.renderHeader();
        chat.listen();
    },
    renderHeader: function() {
        const h = document.getElementById('my-profile');
        const isC = this.user.role === 'creator';
        h.innerHTML = `<b>${this.user.nick} ${isC ? '✔️' : ''}</b> <span class="badge b-${this.user.role}">${this.user.role}</span>`;
    }
};

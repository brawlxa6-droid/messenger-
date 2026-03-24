const pubnub = new PubNub({
    publishKey: "pub-c-dec5eaac-d0ac-487d-ae9f-469b34886d9f",
    subscribeKey: "sub-c-58608d4b-4d50-4c12-84ed-a60548ad51f8",
    userId: "temp"
});

const chat = {
    send: function() {
        const input = document.getElementById('m-input');
        if(!input.value) return;

        pubnub.publish({
            channel: "global_chat",
            message: {
                text: input.value,
                sender: auth.user.nick,
                role: auth.user.role
            }
        });
        input.value = '';
    },
    listen: function() {
        pubnub.subscribe({ channels: ["global_chat"] });
        pubnub.addListener({
            message: (m) => {
                this.renderMessage(m.message);
            }
        });
    },
    renderMessage: function(data) {
        const box = document.getElementById('chat-box');
        const div = document.createElement('div');
        div.className = "msg-item ani-fadeInUp";

        let dot = data.role === 'moderator' ? '<span class="dot dot-mod"></span>' : 
                  data.role === 'helper' ? '<span class="dot dot-helper"></span>' : '';
        
        let badge = data.role === 'user' ? '' : `<span class="badge b-${data.role}">${data.role}</span>`;

        div.innerHTML = `${dot}<b>${data.sender}</b> ${badge}<br>${data.text}`;
        box.appendChild(div);
        box.scrollTop = box.scrollHeight;
    }
};

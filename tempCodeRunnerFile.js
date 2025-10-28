function displayMessages(contactId) {
    // Clear messages
    chatMessages.innerHTML = '';
    
    // Get messages
    const messages = mockMessages[contactId] || [];
    
    // Check if there are any messages
    if (messages.length === 0) {
        chatMessages.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-comments"></i>
                <h3>No messages yet</h3>
                <p>Start a conversation with this traveler</p>
            </div>
        `;
        return;
        // Enable message input
        document.querySelector('.chat-input').style.display = 'flex';
        return;
    }
    
    // Display messages
    messages.forEach(message => {
        const messageEl = document.createElement('div');
        messageEl.className = `message ${message.senderId === currentUser.id ? 'sent' : 'received'}`;
        messageEl.innerHTML = `
            <div class="message-content">${message.content}</div>
            <div class="message-time">${formatTime(message.timestamp)}</div>
        `;
        chatMessages.appendChild(messageEl);
    });
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Enable message input
    document.querySelector('.chat-input').style.display = 'flex';
}


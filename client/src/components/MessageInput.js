import { useState, useRef, useEffect } from 'react';
import '../styles/message-input.css';

function MessageInput({ onSendMessage, disabled }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    // resize whenever text changes
    resize();
  }, [text]);

  function resize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const max = 200; // max height in px
    const newHeight = Math.min(el.scrollHeight, max);
    el.style.height = newHeight + 'px';
    el.style.overflowY = el.scrollHeight > max ? 'auto' : 'hidden';
  }

  function handleSubmit(event) {
    event.preventDefault();

    const normalizedText = text.trim();

    if (!normalizedText) {
      return;
    }

    onSendMessage(normalizedText);
    setText('');

    // reset height after clearing
    requestAnimationFrame(resize);
  }

  function handleChange(event) {
    setText(event.target.value);
  }

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <textarea
        ref={textareaRef}
        className="message-input__field"
        placeholder="Введіть повідомлення..."
        value={text}
        onChange={handleChange}
        disabled={disabled}
        rows={1}
      />
      <button className="message-input__button" type="submit" disabled={disabled}>
        Надіслати
      </button>
    </form>
  );
}

export default MessageInput;

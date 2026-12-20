import { useEffect, useState } from "react"
import { AlertCircle, Check, X } from "lucide-react"

export type ContactToastMessage = {
  id: number
  type: "success" | "error"
  title: string
  description: string
}

type ContactToastProps = {
  message: ContactToastMessage
  onDismiss: (id: number) => void
}

export function ContactToast({ message, onDismiss }: ContactToastProps) {
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsClosing(true), 5000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div
      className={`contact-toast${isClosing ? " contact-toast-closing" : ""}`}
      data-type={message.type}
      role={message.type === "success" ? "status" : "alert"}
      aria-live={message.type === "success" ? "polite" : "assertive"}
      aria-atomic="true"
      onAnimationEnd={(event) => {
        if (isClosing && event.target === event.currentTarget) onDismiss(message.id)
      }}
    >
      <div className="contact-toast-content">
        <span className="contact-toast-icon" aria-hidden="true">
          {message.type === "success" ? <Check /> : <AlertCircle />}
        </span>
        <div className="contact-toast-copy">
          <strong>{message.title}</strong>
          <p>{message.description}</p>
        </div>
        <button
          className="contact-toast-close"
          type="button"
          aria-label="Close notification"
          onClick={() => setIsClosing(true)}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="contact-toast-progress" aria-hidden="true" />
    </div>
  )
}

"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"

const ContactForm = () => {
  const { language, t } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Logic to handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <div>
      <h2>{t("contactFormTitle")}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">{t("contactFormName")}</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required />
        </div>
        <div>
          <label htmlFor="email">{t("contactFormEmail")}</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required />
        </div>
        <div>
          <label htmlFor="message">{t("contactFormMessage")}</label>
          <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required />
        </div>
        <button type="submit">{t("contactFormSubmit")}</button>
      </form>
    </div>
  )
}

export default ContactForm

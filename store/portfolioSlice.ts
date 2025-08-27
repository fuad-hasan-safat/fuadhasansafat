import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface PortfolioState {
  activeSection: string
  theme: "light" | "dark"
  contactForm: {
    name: string
    email: string
    message: string
  }
}

const initialState: PortfolioState = {
  activeSection: "about",
  theme: "light",
  contactForm: {
    name: "",
    email: "",
    message: "",
  },
}

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {
    setActiveSection: (state, action: PayloadAction<string>) => {
      state.activeSection = action.payload
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light"
    },
    updateContactForm: (state, action: PayloadAction<Partial<PortfolioState["contactForm"]>>) => {
      state.contactForm = { ...state.contactForm, ...action.payload }
    },
    resetContactForm: (state) => {
      state.contactForm = initialState.contactForm
    },
  },
})

export const { setActiveSection, toggleTheme, updateContactForm, resetContactForm } = portfolioSlice.actions
export default portfolioSlice.reducer

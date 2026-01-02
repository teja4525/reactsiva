import { createContext, useReducer } from "react";

export const ThemeContext = createContext();

const reducer = (state) => ({ dark: !state.dark });

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, { dark: false });

  return (
    <ThemeContext.Provider
      value={{ dark: state.dark, toggle: () => dispatch() }}
    >
      <div className={state.dark ? "dark" : ""}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};





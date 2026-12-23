import React from 'react'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

type ColorTextFieldProps = TextFieldProps

// oxlint-disable-next-line viclafouch/no-forward-ref -- React 18 is a supported peer
export const ColorTextField = React.forwardRef(
  (
    { className, ...restTextFieldProps }: ColorTextFieldProps,
    ref: React.ForwardedRef<HTMLDivElement>
  ) => {
    return (
      <TextField
        className={`MuiColorInput-TextField ${className || ''}`}
        ref={ref}
        {...restTextFieldProps}
      />
    )
  }
)

'use client'

import React from 'react'
import { ColorButton } from '@components/color-button/color-button'
import { ColorPopoverBody } from '@components/color-popover-body/color-popover-body'
import { ColorPopover } from '@components/color-popover/color-popover'
import { TinyColor } from '@ctrl/tinycolor'
import InputAdornment from '@mui/material/InputAdornment'
import type { PopoverProps } from '@mui/material/Popover'
import { useThemeProps } from '@mui/material/styles'
import { mergeSlotProps, useForkRef } from '@mui/material/utils'
import { FORMAT_FALLBACK } from '@shared/constants/fallback'
import {
  buildColors,
  buildValueFromTinyColor,
  stringifyInputValue
} from '@shared/helpers/format'
import { useInputValue } from '@shared/hooks/use-input-value'
import type { MuiColorInputProps } from '@shared/types/mui-color-input'
import { Root } from './mui-color-input.styled'

export const MuiColorInput = (inProps: MuiColorInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiColorInput' })
  const {
    value,
    format = FORMAT_FALLBACK,
    onChange,
    onBlur,
    adornmentPosition = 'start',
    PopoverProps: { onClose, ...restPopoverProps } = {},
    Adornment = ColorButton,
    fallbackValue,
    isAlphaHidden,
    disablePopover = false,
    disabled = false,
    className,
    slotProps,
    ref,
    inputRef: inputRefFromProps,
    ...restTextFieldProps
  } = props
  const rootRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const handleRootRef = useForkRef(rootRef, ref)
  const handleInputRef = useForkRef(inputRef, inputRefFromProps)
  const generatedId = React.useId()
  const popoverId = restPopoverProps.id ?? generatedId
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null)
  const currentTinyColor = new TinyColor(value, { format })
  const { inputValue, setInputValue, setPreviousValue } = useInputValue(
    value,
    format
  )
  const isOpen = anchorEl !== null

  const updateValue = (newValue: string) => {
    setPreviousValue(newValue)
    onChange?.(newValue, buildColors(newValue))
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newInputValue = event.target.value
    setInputValue(newInputValue)
    updateValue(
      newInputValue === ''
        ? ''
        : buildValueFromTinyColor(new TinyColor(newInputValue), format)
    )
  }

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    onBlur?.(event)
    const typedTinyColor = new TinyColor(inputValue)

    if (typedTinyColor.isValid) {
      if (typedTinyColor.format !== format) {
        setInputValue(buildValueFromTinyColor(typedTinyColor, format))
      }
    } else if (inputValue !== '' && fallbackValue) {
      const newValue = buildValueFromTinyColor(
        new TinyColor(fallbackValue),
        format
      )
      setInputValue(newValue)
      updateValue(newValue)
    }
  }

  const handlePopoverChange = (newValue: string) => {
    setInputValue(newValue)
    updateValue(newValue)
  }

  const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()

    if (!disabled) {
      setAnchorEl(rootRef.current)
    }
  }

  const handleClose: PopoverProps['onClose'] = (event, reason) => {
    onClose?.(event, reason)
    setAnchorEl(null)
    queueMicrotask(() => {
      inputRef.current?.focus()
    })
  }

  const buttonProps = disablePopover
    ? { component: 'span' as const, tabIndex: -1, 'aria-hidden': true }
    : {
        onClick: handleOpen,
        'aria-label': 'Open the color picker',
        'aria-haspopup': 'dialog' as const,
        'aria-expanded': isOpen,
        'aria-controls': isOpen ? popoverId : undefined
      }

  const colorButton = (
    <InputAdornment position={adornmentPosition}>
      <Adornment
        {...buttonProps}
        disabled={disabled}
        disablePopover={disablePopover}
        bgColor={currentTinyColor.toString()}
        isBgColorValid={inputValue !== '' && currentTinyColor.isValid}
      />
    </InputAdornment>
  )

  return (
    <>
      <Root
        spellCheck="false"
        autoComplete="off"
        {...restTextFieldProps}
        ownerState={props}
        ref={handleRootRef}
        inputRef={handleInputRef}
        className={`MuiColorInput-TextField ${className || ''}`}
        type="text"
        value={stringifyInputValue(inputValue)}
        disabled={disabled}
        onChange={handleInputChange}
        onBlur={handleBlur}
        slotProps={{
          ...slotProps,
          input: mergeSlotProps(slotProps?.input, {
            [`${adornmentPosition}Adornment`]: colorButton
          })
        }}
      />
      {!disablePopover ? (
        <ColorPopover
          open={isOpen}
          position={adornmentPosition}
          anchorEl={anchorEl}
          onClose={handleClose}
          {...restPopoverProps}
          id={popoverId}
        >
          <ColorPopoverBody
            onChange={handlePopoverChange}
            currentColor={currentTinyColor}
            format={format}
            isAlphaHidden={isAlphaHidden}
          />
        </ColorPopover>
      ) : null}
    </>
  )
}

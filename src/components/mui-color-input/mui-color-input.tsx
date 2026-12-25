'use client'

import React from 'react'
import { ColorButton } from '@components/color-button/color-button'
import { ColorPopoverBody } from '@components/color-popover-body/color-popover-body'
import { ColorPopover } from '@components/color-popover/color-popover'
import { HiddenInput } from '@components/hidden-input/hidden-input'
import { TinyColor } from '@ctrl/tinycolor'
import InputAdornment from '@mui/material/InputAdornment'
import { useThemeProps } from '@mui/material/styles'
import { mergeSlotProps, useControlled, useForkRef } from '@mui/material/utils'
import { colorInputClasses } from '@shared/constants/classes'
import {
  buildColors,
  buildValueFromTinyColor,
  stringifyInputValue
} from '@shared/helpers/format'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import { useFormReset } from '@shared/hooks/use-form-reset'
import { useInputValue } from '@shared/hooks/use-input-value'
import type {
  MuiColorInputOwnerState,
  MuiColorInputProps,
  MuiColorInputValue
} from '@shared/types/mui-color-input'
import { Root } from './mui-color-input.styled'

export const MuiColorInput = (inProps: MuiColorInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiColorInput' })
  const {
    value: valueFromProps,
    defaultValue = '',
    name,
    fallbackValue,
    format = 'rgb',
    onChange,
    onBlur,
    adornmentPosition = 'start',
    disablePopover = false,
    hideAlpha = false,
    disabled = false,
    classes,
    className,
    slots,
    slotProps,
    ref,
    inputRef: inputRefFromProps,
    ...restTextFieldProps
  } = props
  const rootRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const handleRootRef = useForkRef(rootRef, ref)
  const handleInputRef = useForkRef(inputRef, inputRefFromProps)
  const popoverId = React.useId()
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null)
  const [value, setValue] = useControlled<MuiColorInputValue>({
    controlled: valueFromProps,
    default: defaultValue,
    name: 'MuiColorInput',
    state: 'value'
  })
  const { inputValue, setInputValue, setPreviousValue } = useInputValue(
    value,
    format
  )
  const color = new TinyColor(value, { format })
  const isOpen = anchorEl !== null
  const ownerState: MuiColorInputOwnerState = {
    ...props,
    format,
    adornmentPosition,
    disablePopover,
    hideAlpha,
    disabled,
    isOpen
  }
  const ColorButtonSlot = slots?.colorButton ?? ColorButton
  const colorButtonProps = resolveSlotProps(slotProps?.colorButton, ownerState)

  useFormReset(inputRef, () => {
    setValue(defaultValue)
  })

  const updateValue = (newValue: string) => {
    setPreviousValue(newValue)
    setValue(newValue)
    onChange?.(newValue, buildColors(newValue))
  }

  const updateInput = (newInputValue: string) => {
    setInputValue(newInputValue)
    updateValue(newInputValue)
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newInputValue = event.target.value
    setInputValue(newInputValue)
    updateValue(buildValueFromTinyColor(new TinyColor(newInputValue), format))
  }

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    onBlur?.(event)
    const typedColor = new TinyColor(inputValue)

    if (typedColor.isValid) {
      if (typedColor.format !== format) {
        setInputValue(buildValueFromTinyColor(typedColor, format))
      }
    } else if (inputValue !== '' && fallbackValue) {
      updateInput(buildValueFromTinyColor(new TinyColor(fallbackValue), format))
    }
  }

  const handleClose = () => {
    setAnchorEl(null)
    queueMicrotask(() => {
      inputRef.current?.focus()
    })
  }

  const buttonAriaProps = disablePopover
    ? { component: 'span' as const, tabIndex: -1, 'aria-hidden': true }
    : {
        'aria-label': 'Open the color picker',
        'aria-haspopup': 'dialog' as const,
        'aria-expanded': isOpen,
        'aria-controls': isOpen ? popoverId : undefined
      }

  return (
    <>
      <Root
        spellCheck="false"
        autoComplete="off"
        {...restTextFieldProps}
        type="text"
        ownerState={ownerState}
        ref={handleRootRef}
        inputRef={handleInputRef}
        className={joinClassNames(
          colorInputClasses.root,
          classes?.root,
          className
        )}
        value={stringifyInputValue(inputValue)}
        disabled={disabled}
        onChange={handleInputChange}
        onBlur={handleBlur}
        slots={slots}
        slotProps={{
          ...slotProps,
          input: mergeSlotProps(slotProps?.input, {
            [`${adornmentPosition}Adornment`]: (
              <InputAdornment position={adornmentPosition}>
                <ColorButtonSlot
                  {...buttonAriaProps}
                  {...colorButtonProps}
                  ownerState={ownerState}
                  bgColor={color.toString()}
                  isBgColorValid={inputValue !== '' && color.isValid}
                  disabled={disabled || colorButtonProps?.disabled}
                  className={joinClassNames(
                    colorInputClasses.colorButton,
                    classes?.colorButton,
                    colorButtonProps?.className
                  )}
                  onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                    colorButtonProps?.onClick?.(event)

                    if (!disabled && !disablePopover) {
                      setAnchorEl(rootRef.current)
                    }
                  }}
                />
              </InputAdornment>
            )
          })
        }}
      />
      <HiddenInput
        name={name}
        value={buildValueFromTinyColor(color, format)}
        disabled={disabled}
      />
      {!disablePopover ? (
        <ColorPopover
          id={popoverId}
          ownerState={ownerState}
          anchorEl={anchorEl}
          onClose={handleClose}
        >
          <ColorPopoverBody
            ownerState={ownerState}
            color={color}
            onChange={updateInput}
          />
        </ColorPopover>
      ) : null}
    </>
  )
}

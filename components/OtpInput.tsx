import React, { useState, useEffect, useRef } from 'react';
import { View, TextInput, StyleSheet, TextInputProps, NativeSyntheticEvent, TextInputKeyPressEventData, StyleProp, ViewStyle } from 'react-native';

type OtpInputProps = {
  code: string;
  setCode: (code: string) => void;
  maximumLength: number;
  setIsPinReady: (ready: boolean) => void;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<ViewStyle>;
  focusColor?: string;
  boxCount?: number;
};

const OtpInput: React.FC<OtpInputProps> = ({
  code,
  setCode,
  maximumLength,
  setIsPinReady,
  style,
  inputStyle,
  textStyle,
  focusColor = '#000',
  boxCount = 6,
}) => {
  const boxArray = new Array(boxCount).fill(0);
  const inputRef = useRef<TextInput>(null);
  const [isInputBoxFocused, setIsInputBoxFocused] = useState(false);

  useEffect(() => {
    // Update pin ready status
    setIsPinReady(code.length === maximumLength);
    // Clean up function
    return () => {
      setIsPinReady(false);
    };
  }, [code]);

  const handleOnChange = (value: string) => {
    // Only allow numbers
    if (isNaN(Number(value))) return;
    
    // Update code state
    setCode(value);
  };

  const handleOnKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
    if (e.nativeEvent.key === 'Backspace') {
      // If backspace is pressed, remove the last digit
      setCode(code.slice(0, -1));
    }
  };

  const handleOnBlur = () => {
    setIsInputBoxFocused(false);
  };

  const handleOnPress = () => {
    setIsInputBoxFocused(true);
    inputRef.current?.focus();
  };

  // Render the boxes
  const boxDigit = (_, index: number) => {
    const emptyInput = '';
    const digit = code[index] || emptyInput;
    const isCurrentValue = index === code.length;
    const isLastValue = index === maximumLength - 1;
    const isCodeComplete = code.length === maximumLength;

    const isValueFocused = isCurrentValue || (isLastValue && isCodeComplete);

    return (
      <View
        key={index}
        style={[
          styles.splitBoxes,
          isInputBoxFocused && isValueFocused && { ...styles.splitBoxesFocused, borderColor: focusColor },
          inputStyle,
        ]}
      >
        <TextInput
          value={digit}
          style={[styles.splitBoxText, textStyle]}
          maxLength={1}
          keyboardType="number-pad"
          testID={`otp-input-${index}`}
          editable={false}
        />
      </View>
    );
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.splitOTPBoxesContainer}>
        {boxArray.map(boxDigit)}
      </View>
      <TextInput
        style={styles.textInputHidden}
        value={code}
        onChangeText={handleOnChange}
        maxLength={maximumLength}
        keyboardType="number-pad"
        ref={inputRef}
        onBlur={handleOnBlur}
        onPressOut={handleOnPress}
        onKeyPress={handleOnKeyPress}
        testID="otp-input"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  splitOTPBoxesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  splitBoxes: {
    width: 45,
    height: 55,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
  },
  splitBoxesFocused: {
    borderWidth: 2,
  },
  splitBoxText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#000',
  },
  textInputHidden: {
    position: 'absolute',
    opacity: 0,
  },
});

export default OtpInput;

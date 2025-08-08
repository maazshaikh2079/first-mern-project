import { useCallback, useReducer } from "react";

const formReducer = (state, action) => {
  switch (action.type) {
    case "INPUT_CHANGE": {
      let formIsValid = true;
      for (const inputId in state.inputs) {
        /* if (!state.inputs[inputId]) {
          continue;  // `continue` means skip this iteration; therefore the bellow code blocks will not execute
        } */
        if (inputId === action.inputId) {
          formIsValid = formIsValid && action.isValid;
        } else {
          formIsValid = formIsValid && state.inputs[inputId].isValid;
        }
      }
      return {
        // formState
        ...state,
        inputs: {
          ...state.inputs,
          [action.inputId]: { value: action.value, isValid: action.isValid },
        },
        isValid: formIsValid,
      };
    }

    case "SET_DATA": {
      return {
        // formState
        // ...state  // not doing this, as we what to overwrite the whole state
        inputs: action.inputs,
        isValid: action.formIsValid,
      };
    }

    default:
      return state;
  }
};

export const useForm = (initialInputs, initialFormValidity) => {
  const [formState, dispatch] = useReducer(formReducer, {
    inputs: initialInputs,
    /*
      inputs: {
        title: {
          value: '',
          isValid: false
        },
        description: {
          value: '',
          isValid: false
        },
        address: {
          value: '',
          isValid: false
        },
      },
      */
    isValid: initialFormValidity,
    //  isValid: false
  });

  const inputHandler = useCallback((id, value, isValid) => {
    // Remember-> #1 - Function that will execute (execution point in Input.jsx and ImageUpload.jsx)
    dispatch({
      // action
      type: "INPUT_CHANGE",
      value: value,
      isValid: isValid,
      inputId: id,
    });
  }, []);
  // const titleInputHandler = useCallback((id, value, isValid) => {}, []);
  // const descriptionInputHandler = useCallback((id, value, isValid) => {}, []);

  // Usually used to set default values in formState (from other compopents) and used to set data in general in formState ->
  const setFormData = useCallback((inputData, formValidity) => {
    dispatch({
      // action
      type: "SET_DATA",
      inputs: inputData,
      formIsValid: formValidity,
    });
  }, []);

  return [formState, inputHandler, setFormData];
};

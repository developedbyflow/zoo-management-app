import {
  type FormErrorProps,
  getErrorMessage,
  FORM_CLASSES,
} from "../../utils/formUtils";

const FormError = ({ error, className = "" }: FormErrorProps) => {
  const errorMessage = getErrorMessage(error);

  if (!errorMessage) return null;

  return <p className={`${FORM_CLASSES.error} ${className}`}>{errorMessage}</p>;
};

export default FormError;

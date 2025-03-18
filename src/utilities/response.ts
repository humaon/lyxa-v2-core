export const response = <T>(message: string, data?: T) => ({
    success: true,
    message,
    data,
  });
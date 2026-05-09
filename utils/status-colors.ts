export const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return '#FFA500';
    case 'ongoing':
      return '#4A90E2';
    case 'finished':
      return '#7ED321';
    default:
      return '#999';
  }
};

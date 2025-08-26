class DataValidation {
  public complainData = (data: any) => {
    const err:string[]= [];
     console.log('Incoming data:', data);
    if (!data.heading || !data.heading.trim() || data.heading === 'undefined') {
      err.push('heading is required');
    }
    if (!data.description || !data.description.trim() || data.description === "undefined") {
      err.push('description is required');
    }
    if (!data.complainAuthority || data.complainAuthority === "undefined") {
      err.push('complainAuthority is required');
    }
    console.log('data validation error', err);
    return err;
  };
 
}

export default DataValidation;

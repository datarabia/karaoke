  export const generateURL= () => {
    let url = window.location.protocol + '//' + window.location.hostname;
    if (window.location.port !=80) {
        url = url + ':' + window.location.port;
    }
    return url;
  }
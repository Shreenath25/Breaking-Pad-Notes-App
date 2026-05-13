export function generateId(){
    return Math.random().toString(36).substr(2,7)
}

export function formatDate(timestamp){
    const now = Date.now()
    const diff = now - timestamp

    const minutes = Math.floor(diff / 1000 / 60)
    const hours   = Math.floor(diff / 1000 / 60 / 60)
    const days    = Math.floor(diff / 1000 / 60 / 60 / 24)

    if (diff < 60_000) {           // less than 1 minute
        return 'Just now'
    } else if (hours < 1) {        // less than 1 hour
        return `${minutes} minutes ago`
    } else if (hours < 24) {       // less than 1 day
        return `${hours} hours ago`
    } else {
        return `${days} days ago`
    }
}

export function debounce(fn, delay){
    let timerId;
    return function(...args){
        clearTimeout(timerId);
        timerId = setTimeout(()=>{
            fn(...args);
        },delay)
    }
}

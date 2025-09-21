setInterval(() => {
    // console.log("Hello Bhaiya");
    d = new Date()
    htime = d.getHours()
    stime = d.getSeconds()
    mtime = d.getMinutes()
    hrotation=30*htime+mtime/2
    srotation=6*stime
    mrotation=6*mtime

    hour.style.transform=`rotate(${hrotation}deg)`
    minute.style.transform=`rotate(${mrotation}deg)`
    second.style.transform=`rotate(${srotation}deg)`
}, 1000)
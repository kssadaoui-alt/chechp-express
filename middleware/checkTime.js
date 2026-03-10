const checkTime = (req, res, next) => {

    const date = new Date();
    const day = date.getDay();
    const hour = date.getHours();

    const isWeekDay = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour <= 17;

    if (isWeekDay && isWorkingHour) {
        next();
    } else {
        res.send("<h1>Application disponible seulement du lundi au vendredi de 9h à 17h</h1>");
    }

};

module.exports = checkTime;
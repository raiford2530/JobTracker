export default {
    convertToNumber: function(value) {
        const numberValue = Number(value);
        return isNaN(numberValue) ? null : numberValue;
    },
    convertToDate: function(value) {
        const dateValue = new Date(value);
        return isNaN(dateValue.getTime()) ? null : dateValue;
    },
    convertDateToString: function(date){
        const newDate = new Date(date);
        return newDate.toISOString().split('T')[0];
    },
    convertDateToAbbreviatedString: function(date){
        const resultDate = new Date(date);
        const dateFormatter = new Intl.DateTimeFormat('en-us', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
        })
        return dateFormatter.format(resultDate);
    },
    formatAsCurrency: function(value){
        return Intl.NumberFormat('en-US', {style: "currency", currency: "USD"}).format(value);
    }
}
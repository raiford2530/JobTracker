export default {
    convertToNumber: function(value) {
        const numberValue = parseFloat(value);
        return isNaN(numberValue) ? null : numberValue;
    },
    convertToDate: function(value) {
        if(value == null){
            return null;
        }

        const[year, month, day] = value.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        
        return isNaN(date.getTime()) ? null : date;
    },
    convertDateToStringYYYYmmdd: function(date){
        if(!(date instanceof Date) || isNaN(date)){
            return '';
        }
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const dd = String(date.getDate()).padStart(2, '0');

        return `${yyyy}-${mm}-${dd}`;
    },
    convertDateToAbbreviatedString: function(date){
        if(date == null){
            return null;
        }

        const resultDate = this.convertToDate(date);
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
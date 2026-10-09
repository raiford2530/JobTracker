export default {
    convertToNumber: function(value) {
        const numberValue = Number(value);
        return isNaN(numberValue) ? 0 : numberValue;
    },
    convertToDate: function(value) {
        const dateValue = new Date(value);
        return isNaN(dateValue.getTime()) ? null : dateValue;
    }
}
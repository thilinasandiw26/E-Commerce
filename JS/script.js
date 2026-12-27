function validateForm() {
    let x = document.forms["form"]["name"].value;
    if(x == ""){
        alert("Name must be filled out");
        return false;
    }    
}

/*$(function(){
    $("form").validate({
        rules:{
            name: "required",
            email: {
                required: true,
                email: true
            }
        },
        messages: {
            name:"Please enter your name",
            email: {
                required: "Please enter your email address",
                email: "Please enter a valid email address"
                }
        },
        submitHandler: function(form) {
            form.submit();
        }
    });
});
 */
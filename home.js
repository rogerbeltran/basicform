function printFormValues(event){
    event.preventDefault();
    var name = document.getElementById('firstName').value;
    var lastname = document.getElementById('lastname').value;
    var age = document.getElementById('age').value;
    var message = 'My name is: ' + name + ' ' + lastname + ', and my age is: ' + age;
    alert(message);
}

function clearFormValues(event){
    event.preventDefault
    document.getElementById('firstName').value = '';
    document.getElementById('lastname').value = '';
    document.getElementById('age').value = '';
}
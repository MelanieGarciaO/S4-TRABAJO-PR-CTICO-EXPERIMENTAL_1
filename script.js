const formulario = document.getElementById("registroForm");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    const correo = document.getElementById("correo").value;

    const password = document.getElementById("password").value;

    const curso = document.getElementById("curso").value;

    if(nombre.trim() === ""){

        alert("El nombre es obligatorio");
        return;
    }

    if(correo.trim() === ""){

        alert("El correo es obligatorio");
        return;
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!correoValido.test(correo)){

        alert("Ingrese un correo válido");
        return;
    }
    if(password.length < 8){

        alert("La contraseña debe tener mínimo 8 caracteres");
        return;
    }
    if(curso === ""){

        alert("Seleccione un curso");
        return;
    }
    alert("Registro exitoso");
});
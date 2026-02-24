$(function(){
	 var ID_Alerta1 = false;
	 var ID_Alerta2 = false;
	 var ID_Alerta3 = false;
	 var ID_Alerta4 = false;
	 var ID_Alerta5 = false;
	 
	 function Verificar()
	 {
		 /* Si todos los campos son correctos, habilita el boton*/
		 if(ID_Alerta1 == true && ID_Alerta2 == true && ID_Alerta3 == true && ID_Alerta4 == true && ID_Alerta5 == true)
		  {
			  $("#ID_Submit_Cuenta").attr("disabled",false);
		  }//if

		 /* Si todos los campos son incorrectos, deshabilita el boton*/
		 else
		  {
			 $("#ID_Submit_Cuenta").attr("disabled",true);
		  }//else
     }
	 /* Verifica campo Apellido*/
	 $("#ID_Text_Apellidos_Usuario").keyup(function(){
		
         var Longitud_Apellidos = $("#ID_Text_Apellidos_Usuario").val().length;
		 
		 if(Longitud_Apellidos>=3)
		 {
			 for(i=0; i<Longitud_Apellidos; i++)
			 {
				 if( ($("#ID_Text_Apellidos_Usuario").val().charAt(i) >='A') && 
				   ( $("#ID_Text_Apellidos_Usuario").val().charAt(i) <='Z') || 
				   ($("#ID_Text_Apellidos_Usuario").val().charAt(i) ==' ') )
				 {
					 ID_Alerta1 = true;
			         $("#ID_Alerta1").hide();
					 Verificar();
				 }//if
				 
				 else
				 {
					 ID_Alerta1 = false;
			         $("#ID_Alerta1").show();
					 break;
				 }//else
			 }//for
			 
		 }//if
		 
		 else
		 {
			 ID_Alerta1 = false;
			 $("#ID_Alerta1").show();
			 Verificar();
		 }//else
		 

    })//verificar campo apellido
	
	/* Verifica campo Nombre*/
	 $("#ID_Text_Nombres_Usuario").keyup(function(){
		
         var Longitud_Nombres = $("#ID_Text_Nombres_Usuario").val().length;
		 
		 if(Longitud_Nombres>=3)
		 {
			 for(i=0; i<Longitud_Nombres; i++)
			 {
				 if( ($("#ID_Text_Nombres_Usuario").val().charAt(i) >='A') && 
				   ( $("#ID_Text_Nombres_Usuario").val().charAt(i) <='Z') ||				   
				   ($("#ID_Text_Nombres_Usuario").val().charAt(i) ==' ') )
				 {
					 ID_Alerta2 = true;
			         $("#ID_Alerta2").hide();
					 Verificar();
				 }//if
				 
				 else
				 {
					 ID_Alerta2 = false;
			         $("#ID_Alerta2").show();
					 break;
				 }//else
			 }//for
			 
		 }//if
		 
		 else
		 {
			 ID_Alerta2 = false;
			 $("#ID_Alerta2").show();
			 Verificar();
		 }//else
		 

    })//verificar campo Nombres
	
	/*Verificar campo Contraseña*/
    $("#ID_Text_Contrasena").keyup(function(){
	 var Longitud_Contrasena = $("#ID_Text_Contrasena").val().length;
	 if(Longitud_Contrasena>=5)
	 {
	    for(i=0; i<Longitud_Contrasena; i++)
		 {
	         if(($("#ID_Text_Contrasena").val().charAt(i) >='A') && 
	         ($("#ID_Text_Contrasena").val().charAt(i) <='Z') ||
			 ($("#ID_Text_Contrasena").val().charAt(i) >='a') &&
	         ($("#ID_Text_Contrasena").val().charAt(i) <='z') ||
	         ($("#ID_Text_Contrasena").val().charAt(i) >= '0') &&
	         ($("#ID_Text_Contrasena").val().charAt(i) <= '9'))
	   
	         {
		         ID_Alerta4 = true;
		         $("#ID_Alerta4").hide();
				 Verificar();
	         }//if
	 
	          else
	         {
		         ID_Alerta4 = false;
		         $("#ID_Alerta4").show();
				 break;
	         }//else
		 }//for
	 }//if
	 
	 else
	 {
		 ID_Alerta4 = false;
		 $("#ID_Alerta4").show();
		 Verificar();
	 }//else
	 
	})//verificar contraseña
	
	/*Verificar campo Verificar Contraseña*/
	$("#ID_Text_Verificar_Contrasena").keyup(function(){
		var Valor_Contrasena = $("#ID_Text_Contrasena").val();
		var Valor_Verificar_Contrasena = $("#ID_Text_Verificar_Contrasena").val();
		
	if(Valor_Verificar_Contrasena == Valor_Contrasena)
		{
			 ID_Alerta5 = true;
		     $("#ID_Alerta5").hide();
			 Verificar();
		}//if
		
		else
		{
			 ID_Alerta5 = false;
		     $("#ID_Alerta5").show();
			 Verificar();
		}//else
	})//fin verificar campo verificar contraseña
    
	/*Verificar campo Correo Select*/
	$("#ID_Direccion_Correo").on("change",function(){
		var Valor_Direccion_Correo = ($("#ID_Direccion_Correo").val());
		var TextS = false;
			if (Valor_Direccion_Correo != "Nada")
		   {
			 ID_Alerta3 = true;
		     $("#ID_Alerta3").hide();  
			 /* TextS = true;
			 alert(TextS); */
			 Verificar();

		   }
		   
		   else
		   {
			 ID_Alerta3 = false;
		     $("#ID_Alerta3").show();
			 /* alert(TextS); */
			 Verificar();
		   }
		
	})//Fin verificar campo Correo Select
	
	/*Verificar Campo Text Correo */
	$("#ID_Text_Correo").keyup(function(){
	 var Longitud_Correo = $("#ID_Text_Correo").val().length;
	 var TextC = false;
	 if(Longitud_Correo>=5)
	 {
	    for(i=0; i<Longitud_Correo; i++)
		 {
	         if(($("#ID_Text_Correo").val().charAt(i) >='a') &&
	         ($("#ID_Text_Correo").val().charAt(i) <='z') ||
	         ($("#ID_Text_Correo").val().charAt(i) >= '0') ||
	         ($("#ID_Text_Correo").val().charAt(i) <= '9'))
	   
	         {  
			     ID_Alerta3 = true;
		         $("#ID_Alerta3").hide();
				 /* TextC = true;
				 alert(TextC); */
				 Verificar();
	         }//if
	 
	          else
	         {
		         ID_Alerta3 = false;
		         $("#ID_Alerta3").show();
				 /* alert(TextC); */
				 break;
	         }//else
		 }//for
	 }//if
	 
	 else
	 {
		 ID_Alerta3 = false;
		 $("#ID_Alerta3").show();
		 /* alert(TextC); */
		 Verificar();
	 }
	})//Fin verificar campo Text Correo
	
	/*
	$("#ID_Checkbox").on(check,function(){
	  if($("#ID_Checkbox") == checked)
	  {
		 $("#ID_Submit_Cuenta").attr("disabled",false);
         alert("Si entra al if");		 
	  }
	  else
	  {
		 $("#ID_Submit_Cuenta").attr("disabled",true);
	  }
	})
	*/
})
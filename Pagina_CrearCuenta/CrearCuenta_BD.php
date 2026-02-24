<?php
     if( isset($_POST["Name_Text_Apellidos_Usuario"]) && 
	 isset($_POST["Name_Text_Nombres_Usuario"]) &&
	 isset($_POST["Name_Text_Correo"]) && 
	 isset($_POST["Name_Direccion_Correo"]) &&
	 isset($_POST["Name_Text_Contrasena"]) )
     {
		 //Los datos llegaron al servidor
		 /*
         echo ($_POST["Name_Text_Apellidos_Usuario"])."<br>";
	     echo ($_POST["Name_Text_Nombres_Usuario"])."<br>";
	     echo ($_POST["Name_Text_Correo"])."<br>";
	     echo ($_POST["Name_Direccion_Correo"])."<br>"; 
	     echo ($_POST["Name_Text_Contrasena"])."<br>";	
         */
		 $Correo = $_POST["Name_Text_Correo"].$_POST["Name_Direccion_Correo"];
         $Apellidos = $_POST["Name_Text_Apellidos_Usuario"];
		 $Nombres = $_POST["Name_Text_Nombres_Usuario"];
		 $Contrasena = $_POST["Name_Text_Contrasena"];
		 
         //Establecer conexion con MySQL
         $Establecer_Conexion = mysqli_connect("localhost","root","","jalb_act1_web");
		 
         if($Establecer_Conexion){
			 
			 // echo"Se establecio conexion";
			 if(Consultar_Correo_Existe($Establecer_Conexion) == 1){
				 //Si la funcion me regreso 1, significa que el usuario no existe y que lo puedo guardar
				 Guardar_Usuario($Establecer_Conexion);
			 }//if
		 }//if
		 
         else{//No se estableció la conexion, por lo tanto enviamos un error
			 echo("<br><br>
		     <div align='center'>
		     <a href='Pagina_CrearCuenta.html'><img width='80%' src = 'Error2.png'></a>
		     </div>");
		 }//else		  
	 }
     
     else
	 {
		 //los datos no llegaron
		 echo("<br><br>
		 <div align='center'>
		 <a href='Pagina_CrearCuenta.html'><img width='80%' src = 'Error1.png'></a>
		 </div>");
	 }
     /*
     function Consultar_Correo_Existe($Establecer_Conexion){
		 global $Correo;
		 $Instruccion = "SELECT Correo_Electronico FROM Crear_Cuenta = '".$Correo."'";
		 echo "Si esta entrando a la funcion Consultar_Correo_Existe";
		 if($Consulta = mysqli_query($Establecer_Conexion,$Instruccion) ){
			 echo "Si está entrando al if";
			 if(mysqli_fetch_assoc($Consulta)){//Si encuentra el usuario
				 //Error 3 el usuario existe
				 echo ("<br><br>
				 <div align = 'center'>
				     <a href = 'Pagina_CrearCuenta.html'><img width = '80%' src = 'Error3.png'></a>
				 </div>");
				 
				 mysqli_close($Establecer_Conexion); //Se cierra la conexion con MySQL
				 return 0;//el usuario ya existe
			 }//if
			 
			 else{//El usuario no existe, entonces se puede guardar
			     echo "El usuario aun no existe";
				 return 1;//el usuario no existe
			 }//else
		 }//if
	 }//Consultar_Usuario_Existe
     */
	 
	 function Consultar_Correo_Existe($Establecer_Conexion){
		//Primero verifica que el ese usuario no esté dado de alta.
		global $Correo;
		$Instruccion = "SELECT Correo_Electronico FROM Crear_Cuenta WHERE Correo_Electronico = '".$Correo."'";
		// echo "Si esta entrando a la funcion Consultar_Correo_Existe";
		if ($Consulta = mysqli_query($Establecer_Conexion,$Instruccion) ){
			if( mysqli_fetch_assoc($Consulta) ){//Si encuentra al usuario
				// Error_3. Ese usuario de acceso ya está existe.
				echo ("<br><br>
				 <div align = 'center'>
				     <a href = 'Pagina_CrearCuenta.html'><img width = '80%' src = 'Error3.png'></a>
				 </div>");
				mysqli_close($Establecer_Conexion);//Se cierra la conexión a MySQL*/
				return 0;
			}//if
			
			
			else{//Si no lo encuentra, se va a evaluar la CURP.
				return 1;
			}//if
		}//if
	}//Consultar_Usuario_Existe()
	 
     function Guardar_Usuario($Establecer_Conexion){
		 global $Apellidos,$Nombres,$Correo,$Contrasena;
		 $Instruccion = "INSERT INTO Crear_Cuenta (Apellidos, Nombres, Correo_Electronico, Contrasena)
		 VALUES('".$Apellidos."','".$Nombres."',
		 '".$Correo."','".$Contrasena."'
		 )";
		 
		 if(mysqli_query($Establecer_Conexion,$Instruccion) ){
			 //Mensaje 1, el usuario se guardó con exito
		     echo ("<br><br>
			 <div align = 'center'>
				 <a href = 'Pagina_CrearCuenta.html'><img width = '80%' src = 'Mensaje1.png'></a>
			 </div>");
			 mysqli_close($Establecer_Conexion);/*Se cierra la conexion con MySQL*/
		 }//if
		 
		 else{
			 echo ("<br><br>
			 <div align = 'center'>
				 <a href = 'Pagina_CrearCuenta.html'><img width = '80%' src = 'Error4.png'></a>
			 </div>");
			 mysqli_close($Establecer_Conexion);/*Se cierra la conexion con MySQL*/
		 }//else
	 }//Guardar_Usuario	 
?>
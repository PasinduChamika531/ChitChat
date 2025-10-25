package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import entity.User;
import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;
import model.HibernateUtil;
import model.Validations;
import org.hibernate.Session;

@MultipartConfig
@WebServlet(name = "UpdateProfile", urlPatterns = {"/UpdateProfile"})
public class UpdateProfile extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseJson = new JsonObject();
        responseJson.addProperty("success", false);

        String id = request.getParameter("userId");
        String mobile = request.getParameter("mobile");
        String firstName = request.getParameter("firstName");
        String lastName = request.getParameter("lastName");
        String oldPassword = request.getParameter("oldPassword");
        String newPassword = request.getParameter("newPassword");
        Part avatarImage = request.getPart("avatarImage");

//        System.out.println(mobile);
//        System.out.println(id);
//        System.out.println(firstName);
//        System.out.println(lastName);
//        System.out.println(oldPassword);
//        System.out.println(newPassword);
        Session session = HibernateUtil.getSessionFactory().openSession();

        User user = (User) session.get(User.class, Integer.parseInt(id));
        System.out.println(newPassword);

       

        if (firstName.isEmpty()) {
            responseJson.addProperty("message", "Please Fill Your First Name");
        } else if (lastName.isEmpty()) {
            responseJson.addProperty("message", "Please Fill Your Last Name");
        } else {
            
             boolean passwordCheck = false;

            if (!newPassword.isEmpty()) {

                if (!oldPassword.isEmpty()) {

                    if (oldPassword.equals(user.getPassword())) {
                        passwordCheck = true;
                        

                    } else {
                        responseJson.addProperty("message", "Old Password Invalid!");
                    }

                } else {
                    responseJson.addProperty("message", "Please Enter old Password!");
                }
            }
            

            user.setFirst_name(firstName);
            user.setLast_name(lastName);

            if (passwordCheck == true) {
                user.setPassword(newPassword);
            }

            session.save(user);
            session.beginTransaction().commit();

            //check uploaded image
            if (avatarImage != null) {
                //image Selected

                String serverPath = request.getServletContext().getRealPath("");
                String avatarImagePath = serverPath + File.separator + "AvatarImages" + File.separator + mobile + ".png";
                File file = new File(avatarImagePath);
                Files.copy(avatarImage.getInputStream(), file.toPath(), StandardCopyOption.REPLACE_EXISTING);

            }

            responseJson.addProperty("success", true);
            responseJson.addProperty("message", "Update Complete");
            responseJson.add("user", gson.toJsonTree(user));
            

        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseJson));

    }

}

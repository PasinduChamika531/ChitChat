package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import entity.User;
import entity.User_Status;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.HibernateUtil;
import org.hibernate.Session;

@WebServlet(name = "LogOut", urlPatterns = {"/LogOut"})
public class LogOut extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseJson = new JsonObject();
        responseJson.addProperty("success", false);

        String id = request.getParameter("id");

        Session session = HibernateUtil.getSessionFactory().openSession();

        //get user
        User user = (User) session.get(User.class, Integer.parseInt(id));

        //get user status
        User_Status user_Status = (User_Status) session.get(User_Status.class, 2);

        //update status to offline
        user.setUser_Status(user_Status);
      
        //update database
        session.save(user);
        session.beginTransaction().commit();
        
        responseJson.addProperty("success", true);
        
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseJson));

    }

}

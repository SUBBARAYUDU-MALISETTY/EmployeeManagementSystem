package com.ihub.www.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ihub.www.model.User;
import com.ihub.www.repo.UserRepository;

@Service
public class AuthService {
	@Autowired
	UserRepository userRepository;
	
	public boolean login(String username,String password)
	{
		User u=userRepository.findByUsername(username);
		if(u==null) return false;
		
		return (u.getPassword().equals(password));
	}
}

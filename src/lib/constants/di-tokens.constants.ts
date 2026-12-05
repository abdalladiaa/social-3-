export const CONTAINER_TOKENS = {
  services: {
    userService: Symbol("UserService"),
    authService: Symbol("AuthService"),
    postService: Symbol("PostService"),
    commentService: Symbol("CommentService"),
  },

  controllers: {
    userController: Symbol("UserController"),
    authController: Symbol("AuthController"),
    postController: Symbol("PostController"),
    commentController: Symbol("CommentController"),
  },

  repositories: {
    userRepository: Symbol("UserRepository"),
    AuthRepository: Symbol("AuthRepository"),
    postRepository: Symbol("PostRepository"),
    commentRepository: Symbol("CommentRepository"),
  },

  utils: {
    cacheProvider: Symbol("CacheProvider"),
    cloudProvider: Symbol("CloudProvider"),
    nodeMailerProvider: Symbol("NodeMailerProvider"),
    firebaseProvider:Symbol("FirebaseProvider"),
    otpService: Symbol("OtpService"),
    securityService: Symbol("SecurityService"),
    tokenService: Symbol("TokenService"),
  },
};

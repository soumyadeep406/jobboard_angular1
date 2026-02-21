app.controller("AuthController", function($scope, $location, AuthService) {

    $scope.login = {};
    $scope.user = { role: 'job_seeker' };
    $scope.message = "";

    $scope.loginUser = function(){
        AuthService.login($scope.login).then(function(res){
            if(res.data.status === "success"){
                var role = res.data.role;
                if(role === "admin"){
                    $location.path("/admin-dashboard");
                } else if(role === "recruiter"){
                    $location.path("/recruiter-dashboard");
                } else {
                    $location.path("/seeker-dashboard");
                }
            } else {
                $scope.message = res.data.message;
            }
        });
    };

    $scope.registerUser = function(){
        AuthService.register($scope.user).then(function(res){
            $scope.message = res.data.message;
            if(res.data.status === 'success'){
                alert("Registration successful! Please log in.");
                $location.path('/login');
            }
        });
    };
});
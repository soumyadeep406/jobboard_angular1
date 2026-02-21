app.controller("MainController", function($scope, $location, AuthService) {
    
    // Check login status for the Navbar
    $scope.isLoggedIn = function() {
        return AuthService.isLoggedIn();
    };

    // Get User Role (to direct to correct dashboard)
    $scope.getDashboardLink = function() {
        var role = AuthService.getRole(); // Assuming you added getRole to AuthService
        if(role === 'admin') return '#!/admin-dashboard';
        if(role === 'recruiter') return '#!/recruiter-dashboard';
        return '#!/seeker-dashboard';
    };

    // Logout Function
    $scope.logout = function() {
        AuthService.logout().then(function() {
            $location.path('/login');
            // Optional: Reload to clear all states
            window.location.reload(); 
        });
    };
    
    // Check active tab for styling
    $scope.isActive = function (viewLocation) { 
        return viewLocation === $location.path();
    };
});
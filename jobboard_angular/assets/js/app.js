var app = angular.module("jobApp", ["ngRoute"]);

app.run(function($rootScope, $location, AuthService) {
    $rootScope.$on("$routeChangeStart", function(event, next, current) {
        // defined in routes.js
        var nextPath = next.originalPath; 
        
        // precise role checks can be expanded here
        var loggedIn = AuthService.isLoggedIn();

        if (nextPath && nextPath.includes('dashboard') && !loggedIn) {
            $location.path("/login");
        }
    });
});
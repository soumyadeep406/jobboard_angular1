app.controller("SeekerController", function ($scope, $http) {

    $scope.profile = {};
    $scope.appliedJobs = [];
    $scope.savedJobs = [];

    // Load profile
    $scope.loadProfile = function () {
        $http.get("api/seeker/profile.php").then(function(res){
            if (res.data.status === "success") {
                $scope.profile = res.data.data;
            }
        });
    };

    // Update profile
    $scope.updateProfile = function () {
        $http.post("api/seeker/profile.php", $scope.profile)
            .then(function(res){
                alert(res.data.message);
            });
    };

    // Applied jobs
    $scope.loadAppliedJobs = function () {
        $http.get("api/seeker/applied-jobs.php")
            .then(function(res){
                $scope.appliedJobs = res.data.data;
            });
    };
    

    // Saved jobs
   $scope.loadSavedJobs = function(){
  $http.get("api/seeker/saved-jobs.php").then(function(res){
    $scope.savedJobs = res.data.data;  // must include: title, city, state, created_at
  });
};

    // Initial load
    $scope.loadProfile();
    $scope.loadAppliedJobs();
    $scope.loadSavedJobs();
});
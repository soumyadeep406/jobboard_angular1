app.controller("HomeController", function($scope, JobService, $location){

    $scope.jobs = [];
    $scope.selectedJob = null;
    $scope.search = {
        skill: "",
        location: ""
    };

    $scope.user = JSON.parse(localStorage.getItem("user"));

$scope.saveJob = function(jobId) {
    alert("Job saved successfully!");
    // Later we will connect this with backend (PHP + DB)
};

    $scope.loadJobs = function(){
        JobService.searchJobs($scope.search.skill, $scope.search.location)
        .then(function(res){
            $scope.jobs = res.data.data;
            if($scope.jobs.length > 0){
                $scope.selectJob($scope.jobs[0]);
            }
        });
    };

    $scope.selectJob = function(job){
        JobService.getJobDetails(job.job_id)
        .then(function(res){
            $scope.selectedJob = res.data;
        });
    };

    $scope.applyJob = function(){
        alert("Please login to apply for this job");
        $location.path("/login");
    };

    $scope.loadJobs();
});

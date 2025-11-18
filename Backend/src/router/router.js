const express = require("express");
const DonorController = require("../controllers/donorController");
const {
  userMulter,
  upload,
  galleryMulter,
  combinedMulter,
  heroMulter,
  copyToDonorProfile,
  Eventupload,
  newsUpload,
  competetionMulter,
} = require("../../middelware/fileUploadMiddelware");
const evenController = require("../controllers/eventController");
const contactController = require("../controllers/contactController");
const MasterController = require("../controllers/masterController");
const eventController = require("../controllers/eventController");
const volunteerController = require("../controllers/volunteerController");
const skilledPersonController = require("../controllers/skilledPersonController");
const BlogController = require("../controllers/blogController");
const CommentController = require("../controllers/commentsController");
const FaqController = require("../controllers/faqController");
const galleryController = require("../controllers/galleryController");
const UserController = require("../controllers/userController");
const mediaController = require("../controllers/socialMediaController");
const heroController = require('../controllers/heroControllers');
const NewsController = require("../controllers/newsController");
const BloodRequirementController = require("../controllers/bloodRequirementController");
const FeedbackController = require("../controllers/feedbackController");
const ParticipantController = require("../controllers/eventParticipantsController");
const SpecializedCategoryController = require("../controllers/specializedCategoryController");
const PersonSpecializedSkillController = require("../controllers/personSpecializedSkillController");
const EventCategoryController = require("../controllers/eventCategoryController");
const guestUserController = require("../controllers/guestUserController");
const verifyFrontendToken = require("../../middelware/authGuard");
const router = express.Router();

router.post("/loginUser", (req, res) => {
  /* #swagger.tags = ['Auth'] 
  */
  UserController.loginUser(req, res);
});

router.post("/forget-password", (req, res) => {
  /* #swagger.tags = ['Auth'] */
  UserController.forgotPassword(req, res);
});

router.post("/reset-password", (req, res) => {
  /* #swagger.tags = ['Auth'] */
  UserController.resetPassword(req, res);
});

router.post("/verify-account", (req, res) => {
  /* #swagger.tags = ['Auth'] */
  UserController.verifyOtp(req, res);
});

router.post("/resendVerifyOtp", (req, res) => {
  /* #swagger.tags = ['Auth'] */
  UserController.resendVerifyOtp(req, res);
});

router.get("/userbyemail/:email", (req, res) => {
  /* #swagger.tags = ['Auth'] */
  UserController.getUserDetailsByEmail(req, res);
});

router.get("/userbyid/:email", (req, res) => {
  /* #swagger.tags = ['Users'] */
  UserController.getUserDetailsByEmail(req, res);
});

router.put("/update-user/:id", userMulter.single("userProfile"), (req, res) => {
  /* #swagger.tags = ['Users'] */
  UserController.updateUserById(req, res);
});

router.put("/update-Password/:id", (req, res) => {
  /* #swagger.tags = ['Users'] */
  UserController.changePassword(req, res);
});

router.put("/update-userProfile/:id", userMulter.single("userProfile"), (req, res) => {
  /* #swagger.tags = ['Users'] */
  UserController.updateUserProfileById(req, res);
});

router.put("/update-admindetails/:id", (req, res) => {
  /* #swagger.tags = ['Users'] */
  UserController.updateAdminDetails(req, res);
});

router.post("/verifyDonor", (req, res) => {
  /* #swagger.tags = ['Users'] */
  UserController.VerifyEmailForVolunteer(req, res);
});

router.post("/add-Both", userMulter.single("userProfile"), (req, res) => {
  /* #swagger.tags = ['Users'] */
  UserController.registerAsBoth(req, res);
});

router.post("/add-category", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  SpecializedCategoryController.createCategory(req, res);
});

router.post("/add-village", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  MasterController.AddVillage(req, res);
});

router.post("/add-profession", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  MasterController.AddProfession(req, res);
});

router.post("/add-intrest", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  MasterController.AddIntrest(req, res);
});

router.get("/all-categories", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  SpecializedCategoryController.getAllCategories(req, res);
});

router.get("/all-villages", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  MasterController.getAllVillages(req, res);
});

router.get("/all-intrests", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  MasterController.getAllIntrests(req, res);
});

router.get("/all-professions", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  MasterController.getAllProfession(req, res);
});

router.get("/get-community-stats", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  MasterController.getCommunityStats(req, res);
});


router.post("/add-volunteer", userMulter.single("userProfile"), (req, res) => {
  /* #swagger.tags = ['Volunteers'] */
  volunteerController.addVolunteer(req, res);
});

router.get("/all-volunteers", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Volunteers'] */
  volunteerController.getAllVolunteers(req, res);
});

router.get("/volunteer/:id", (req, res) => {
  /* #swagger.tags = ['Volunteers'] */
  volunteerController.getVolunteer(req, res);
});

router.put("/update-volunteer/:id", userMulter.single("userProfile"), (req, res) => {
  /* #swagger.tags = ['Volunteers'] */
  volunteerController.updateVolunteer(req, res);
});

router.delete("/delete-volunteer/:id", (req, res) => {
  /* #swagger.tags = ['Volunteers'] */
  volunteerController.deleteVolunteer(req, res);
});

router.post("/upgradeTovolunteer", (req, res) => {
  /* #swagger.tags = ['Volunteers'] */
  volunteerController.UpgradeToVolunteer(req, res);
});

router.post("/add-skilledperson", userMulter.single("userProfile"), (req, res) => {
  /* #swagger.tags = ['Members'] */
  skilledPersonController.addSkilledPerson(req, res);
});

router.get("/all-skilledPersons", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Members'] */
  skilledPersonController.getAllSkilledPersons(req, res);
});

router.get("/skilledPerson/:id", (req, res) => {
  /* #swagger.tags = ['Members'] */
  skilledPersonController.getSkilledPerson(req, res);
});

router.put("/update-skilledPerson/:id", (req, res) => {
  /* #swagger.tags = ['Members'] */
  skilledPersonController.updateSkilledPerson(req, res);
});

router.delete("/delete-skilledPerson/:id", (req, res) => {
  /* #swagger.tags = ['Members'] */
  skilledPersonController.deleteSkilledPerson(req, res);
});

router.post("/upgradeToMember", (req, res) => {
  /* #swagger.tags = ['Members'] */
  skilledPersonController.UpgradeToMember(req, res);
});

router.post("/add-donor", userMulter.single("userProfile"), (req, res) => {
  /* #swagger.tags = ['Blood Donors'] */
  DonorController.createdonor(req, res);
});

router.get("/all-donors", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Blood Donors'] */
  DonorController.getAllDonors(req, res);
});

router.get("/donor/:id", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Blood Donors'] */
  DonorController.getDonor(req, res);
});

router.put("/update-donor/:id", userMulter.single("userProfile"), (req, res) => {
  /* #swagger.tags = ['Blood Donors'] */
  DonorController.updateDonor(req, res);
});

router.delete("/delete-donor/:id", (req, res) => {
  /* #swagger.tags = ['Blood Donors'] */
  DonorController.deleteDonor(req, res);
});

router.post("/upgradeTodonor", (req, res) => {
  /* #swagger.tags = ['Blood Donors'] */
  DonorController.upgradeTodonor(req, res);
});


router.post("/add-contact", (req, res) => {
  /* #swagger.tags = ['Contact'] */
  contactController.createContact(req, res);
});

router.get("/all-contactRequests", (req, res) => {
  /* #swagger.tags = ['Contact'] */
  contactController.getAllContactRequests(req, res);
});

router.get("/request/:id", (req, res) => {
  /* #swagger.tags = ['Contact'] */
  contactController.getContactById(req, res);
});

router.put("/update-request/:id", (req, res) => {
  /* #swagger.tags = ['Contact'] */
  contactController.updateContactById(req, res);
});

router.delete("/delete-request/:id", (req, res) => {
  /* #swagger.tags = ['Contact'] */
  contactController.deleteContactById(req, res);
});

router.post(
  "/add-event",
  Eventupload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "additionalThumbnail", maxCount: 10 },
  ]),
  (req, res) => {
    /* #swagger.tags = ['Events'] */
    evenController.createEvent(req, res);
  }
);

router.get("/all-events", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Events'] */
  eventController.getAllevents(req, res);
});

router.get("/all-RequestEvents", (req, res) => {
  /* #swagger.tags = ['Events'] */
  eventController.getAllrequestevents(req, res);
});

router.put("/approveEvent/:id", (req, res) => {
  /* #swagger.tags = ['Events'] */
  evenController.updateEventActivation(req, res);
});

router.get("/event/:id", (req, res) => {
  /* #swagger.tags = ['Events'] */
  eventController.geteventById(req, res);
});

router.get("/User-event/:id", (req, res) => {
  /* #swagger.tags = ['Events'] */
  eventController.getAllEventsByOrganiserId(req, res);
});

router.delete("/delete-event/:id", (req, res) => {
  /* #swagger.tags = ['Events'] */
  evenController.deleteEventById(req, res);
});

router.put(
  "/update-event/:id",
  Eventupload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "additionalThumbnail", maxCount: 10 },
  ]),
  (req, res) => {
    /* #swagger.tags = ['Events'] */
    evenController.updateEventById(req, res);
  }
);

router.get("/get-paginated-events", (req, res) => {
  /* #swagger.tags = ['Events'] */
  eventController.getPaginatedEvents(req, res);
});

router.get("/get-Allevents", (req, res) => {
  /* #swagger.tags = ['Events'] */
  eventController.getAllForEvents(req, res);
});

router.post("/get-event", (req, res) => {
  /* #swagger.tags = ['Events'] */
  eventController.getEventByTitle(req, res);
});

router.get("/get/allEventCategories", (req, res) => {
  /* #swagger.tags = ['Events'] */
  EventCategoryController.getAllEventCategories(req, res);
});


router.post("/add-eventParticipant", competetionMulter.single("upload"), (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.createParticipant(req, res);
});

router.get("/get-all/Eventparticipants", (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.getAllParticipants(req, res);
});

router.get("/get-all/Eventparticipantswithoutpagination", (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.getAllParticipantswithoutpagination(req, res);
});

router.get("/get-all/Eventparticipantswithoutpaginationartgallery", (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.getAllArtGalleryParticipantswithoutpagination(req, res);
});

router.get("/get/Eventparticipant/:id", (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.getEventParticipant(req, res);
});

router.post("/update/Eventparticipant/:id", (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.updateEventParticipant(req, res);
});

router.post("/delete-eventParticipant/:id", (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.deleteEventParticipantById(req, res);
});

router.post("/get/e-certificates", (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.getAllIssuedCertificates(req, res);
});

router.post("/attendedEvent", (req, res) => {
  /* #swagger.tags = ['Event Participants'] */
  ParticipantController.attendedEvent(req, res);
});

router.post("/add-news", newsUpload.fields([{ name: "thumbnail", maxCount: 1 }]), (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.addNews(req, res);
});

router.get("/paginated-news", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.getPaginatedNews(req, res);
});

router.get("/get-news/:title", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.getNewsByTitle(req, res);
});

router.get("/getNewsById/:id", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.getNewsById(req, res);
});

router.post("/update-news/:id", newsUpload.fields([{ name: "thumbnail", maxCount: 1 }]), (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.updateNews(req, res);
});

router.delete("/delete-news/:id", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.deleteNews(req, res);
});

router.post("/approve-news", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.approveNews(req, res);
});

router.post("/disapprove-news", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.disapproveNews(req, res);
});

router.post("/publish-news", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.publishNews(req, res);
});

router.post("/Unpublish-news", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.UnpublishNews(req, res);
});

router.post("/add-newscomment", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.addNewsComment(req, res);
});

router.get("/news-allcomments", (req, res) => {
  /* #swagger.tags = ['News'] */
  NewsController.getAllNewsComments(req, res);
});

router.post("/add-blog", upload.fields([{ name: "thumbnail", maxCount: 1 }]), (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.addBlog(req, res);
});

router.get("/paginated-blogs", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.getPaginatedBlogs(req, res);
});

router.get("/get-blog/:title", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.getBlogByTitle(req, res);
});

router.get("/getBlogById/:id", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.getBlogById(req, res);
});

router.post("/update-blog/:id", upload.fields([{ name: "thumbnail", maxCount: 1 }]), (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.updateBlog(req, res);
});

router.delete("/delete-blog/:id", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.deleteBlog(req, res);
});

router.post("/approve-blog", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.approveBlog(req, res);
});

router.post("/disapprove-blog", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.disApproveBlog(req, res);
});

router.post("/publish-blog", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.publishBlog(req, res);
});

router.post("/Unpublish-blog", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.UnpublishBlog(req, res);
});

router.post("/add-blogcomment", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.addBlogComment(req, res);
});

router.get("/blog-allcomments", (req, res) => {
  /* #swagger.tags = ['Blogs'] */
  BlogController.getAllBlogComments(req, res);
});

router.post("/add-comment", (req, res) => {
  /* #swagger.tags = ['Comments'] */
  CommentController.addComment(req, res);
});

router.get("/comments", (req, res) => {
  /* #swagger.tags = ['Comments'] */
  CommentController.getAllComments(req, res);
});

router.get("/blog-comment/:id", (req, res) => {
  /* #swagger.tags = ['Comments'] */
  CommentController.getCommentBlogById(req, res);
});

router.get("/comment/:id", (req, res) => {
  /* #swagger.tags = ['Comments'] */
  CommentController.getCommentById(req, res);
});

router.post("/add-question", (req, res) => {
  /* #swagger.tags = ['FAQ'] */
  FaqController.createFaq(req, res);
});

router.get("/all-faqs", (req, res) => {
  /* #swagger.tags = ['FAQ'] */
  FaqController.getAllFaqs(req, res);
});

router.get("/faq/:id", (req, res) => {
  /* #swagger.tags = ['FAQ'] */
  FaqController.getFaqById(req, res);
});

router.put("/answer-faq/:id", (req, res) => {
  /* #swagger.tags = ['FAQ'] */
  FaqController.updateFaqById(req, res);
});

router.delete("/delete-faq/:id", (req, res) => {
  /* #swagger.tags = ['FAQ'] */
  FaqController.deleteFaqById(req, res);
});


router.post("/add-image", galleryMulter.single("image"), (req, res) => {
  /* #swagger.tags = ['Gallery'] */
  galleryController.createImage(req, res);
});

router.get("/images", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Gallery'] */
  galleryController.getPaginatedImages(req, res);
});

router.get("/all-images", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Gallery'] */
  galleryController.getAllImages(req, res);
});

router.delete("/delete-image/:id", (req, res) => {
  /* #swagger.tags = ['Gallery'] */
  galleryController.deleteImageById(req, res);
});

router.post("/approve-image", (req, res) => {
  /* #swagger.tags = ['Gallery'] */
  galleryController.approveImage(req, res);
});

router.post("/disapprove-image", (req, res) => {
  /* #swagger.tags = ['Gallery'] */
  galleryController.disApproveImage(req, res);
});

router.get("/links", (req, res) => {
  /* #swagger.tags = ['Social Media'] */
  mediaController.getAllLinks(req, res);
});

router.get("/user-links/:id", (req, res) => {
  /* #swagger.tags = ['Social Media'] */
  mediaController.getLinksByUserId(req, res);
});

router.post("/userlink/:id", (req, res) => {
  /* #swagger.tags = ['Social Media'] */
  mediaController.AddOrUpdateUrl(req, res);
});

router.get("/all-auditlogs", (req, res) => {
  /* #swagger.tags = ['Audit Logs'] */
  MasterController.getAllAuditLogs(req, res);
});

router.post("/add-hero", heroMulter.single("photo_url"), (req, res) => {
  /* #swagger.tags = ['Heroes'] */
  heroController.addHero(req, res);
});

router.get("/heroes", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Heroes'] */
  heroController.getPaginatedHeroes(req, res);
});

router.get("/hero-detail/:id", (req, res) => {
  /* #swagger.tags = ['Heroes'] */
  heroController.getHero(req, res);
});

router.post("/update-hero/:id", heroMulter.single("photo_url"), (req, res) => {
  /* #swagger.tags = ['Heroes'] */
  heroController.updateHero(req, res);
});

router.delete("/delete-hero/:id", (req, res) => {
  /* #swagger.tags = ['Heroes'] */
  heroController.deleteHero(req, res);
});

router.get("/get-community-stats", (req, res) => {
  /* #swagger.tags = ['Master Data'] */
  MasterController.getCommunityStats(req, res);
});

router.post("/add-requirement", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Blood Requirement'] */
  BloodRequirementController.createRequest(req, res);
});

router.get("/all-requirements", verifyFrontendToken, (req, res) => {
  /* #swagger.tags = ['Blood Requirement'] */
  BloodRequirementController.getAllBloodRequirementRequests(req, res);
});

router.get("/get-requirement/:id", (req, res) => {
  /* #swagger.tags = ['Blood Requirement'] */
  BloodRequirementController.getBloodRequirement(req, res);
});

router.post("/update-requirement/:id", (req, res) => {
  /* #swagger.tags = ['Blood Requirement'] */
  BloodRequirementController.updateBloodRequirement(req, res);
});

router.delete("/delete-requirement/:id", (req, res) => {
  /* #swagger.tags = ['Blood Requirement'] */
  BloodRequirementController.deleteBloodRequirementRequestById(req, res);
});

router.post("/approve-requirement", (req, res) => {
  /* #swagger.tags = ['Blood Requirement'] */
  BloodRequirementController.approveBloodRequirementRequest(req, res);
});

router.post("/disapprove-requirement", (req, res) => {
  /* #swagger.tags = ['Blood Requirement'] */
  BloodRequirementController.disApproveBloodRequirementRequest(req, res);
});

router.post("/add-feedback", (req, res) => {
  /* #swagger.tags = ['Feedback'] */
  FeedbackController.addFeedback(req, res);
});

router.get("/all-feedbacks", (req, res) => {
  /* #swagger.tags = ['Feedback'] */
  FeedbackController.getPaginatedFeedbacks(req, res);
});

router.post("/addSkills", (req, res) => {
  /* #swagger.tags = ['Specialized Skills'] */
  PersonSpecializedSkillController.addPersonSpecializedSkill(req, res);
});

router.post("/getskillsofperson", (req, res) => {
  /* #swagger.tags = ['Specialized Skills'] */
  PersonSpecializedSkillController.getSkillsForPerson(req, res);
});

router.post("/deleteskillofperson", (req, res) => {
  /* #swagger.tags = ['Specialized Skills'] */
  PersonSpecializedSkillController.deletePersonSpecializedSkill(req, res);
});

router.get("/getallpersonhavingskill", (req, res) => {
  /* #swagger.tags = ['Specialized Skills'] */
  PersonSpecializedSkillController.getAllPersonhavingSpecializedSkill(req, res);
});

router.post("/addGuestUser", (req, res) => {
  /* #swagger.tags = ['Guest Users'] */
  guestUserController.addGuestUser(req, res);
});

module.exports = router;
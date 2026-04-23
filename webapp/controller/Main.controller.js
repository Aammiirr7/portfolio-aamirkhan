sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, Fragment, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("portfolio.aamirkhan.controller.Main", {
        
        onInit: function () {
            // Initialize the view
            var oView = this.getView();
            
            // Add smooth scroll behavior
            this._initSmoothScroll();
        },
        
        /**
         * Initialize smooth scrolling behavior
         */
        _initSmoothScroll: function () {
            // Add CSS for smooth scrolling
            var style = document.createElement('style');
            style.textContent = 'html { scroll-behavior: smooth; }';
            document.head.appendChild(style);
        },
        
        /**
         * Handle navigation button clicks
         * @param {sap.ui.base.Event} oEvent - The button press event
         */
        onNavClick: function (oEvent) {
            var oButton = oEvent.getSource();
            var sSectionId = oButton.data("section");
            this._scrollToSection(sSectionId);
        },
        
        /**
         * Scroll to a specific section
         * @param {string} sSectionId - The ID of the section to scroll to
         */
        _scrollToSection: function (sSectionId) {
            var oSection = this.byId(sSectionId);
            if (oSection) {
                var oDomRef = oSection.getDomRef();
                if (oDomRef) {
                    oDomRef.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'start' 
                    });
                }
            }
        },
        
        /**
         * Handle View Projects button click
         */
        onViewProjects: function () {
            this._scrollToSection("projectsSection");
        },
        
        /**
         * Handle Contact Me button click
         */
        onContactMe: function () {
            this._scrollToSection("contactSection");
        },
        
        /**
         * Handle scroll down indicator click
         */
        onScrollDown: function () {
            this._scrollToSection("aboutSection");
        },
        
        /**
         * Handle email icon click
         */
        onEmailClick: function () {
            var sEmail = this.getView().getModel("portfolio").getProperty("/profile/email");
            window.location.href = "mailto:" + sEmail;
        },
        
        /**
         * Handle LinkedIn icon click
         */
        onLinkedInClick: function () {
            var sLinkedIn = this.getView().getModel("portfolio").getProperty("/profile/linkedin");
            window.open(sLinkedIn, "_blank");
        },
        
        /**
         * Handle send message button click
         */
        onSendMessage: function () {
            var oView = this.getView();
            var sName = sap.ui.getCore().byId("contactName") ? 
                        sap.ui.getCore().byId("contactName").getValue() : "";
            var sEmail = sap.ui.getCore().byId("contactEmail") ? 
                         sap.ui.getCore().byId("contactEmail").getValue() : "";
            var sMessage = sap.ui.getCore().byId("contactMessage") ? 
                           sap.ui.getCore().byId("contactMessage").getValue() : "";
            
            // Validate required fields
            if (!sName || !sEmail || !sMessage) {
                MessageToast.show("Please fill in all required fields");
                return;
            }
            
            // Validate email format
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(sEmail)) {
                MessageToast.show("Please enter a valid email address");
                return;
            }
            
            // Show success message (In a real app, this would send the message)
            MessageToast.show("Thank you for your message! I'll get back to you soon.");
            
            // Clear form fields
            if (sap.ui.getCore().byId("contactName")) {
                sap.ui.getCore().byId("contactName").setValue("");
            }
            if (sap.ui.getCore().byId("contactEmail")) {
                sap.ui.getCore().byId("contactEmail").setValue("");
            }
            if (sap.ui.getCore().byId("contactSubject")) {
                sap.ui.getCore().byId("contactSubject").setValue("");
            }
            if (sap.ui.getCore().byId("contactMessage")) {
                sap.ui.getCore().byId("contactMessage").setValue("");
            }
        },
        
        /**
         * Format skill level for display
         * @param {number} iLevel - The skill level
         * @returns {string} - The state for the progress indicator
         */
        formatSkillState: function (iLevel) {
            if (iLevel >= 80) {
                return "Success";
            } else if (iLevel >= 60) {
                return "Warning";
            }
            return "Error";
        }
        
    });
});